// Reads words aloud with the browser's built-in voice.
import { S } from './state.js';

let voice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices();
  return vs.find(v => /en-US/.test(v.lang) && /Samantha|Google US|Aria|Jenny/.test(v.name)) || vs.find(v => /^en/.test(v.lang)) || null;
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { voice = pickVoice(); };

export function speak(parts, slow) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  const rate = Math.max(0.6, (S ? S.rate : 0.9) - (slow ? 0.25 : 0));
  return new Promise(res => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(parts.join(' ... '));
    u.rate = rate; u.lang = 'en-US'; voice = voice || pickVoice(); if (voice) u.voice = voice;
    u.onend = res; u.onerror = res; speechSynthesis.speak(u); setTimeout(res, 15000);
  });
}
export function hush() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }

let ac = null;
export function blip(kind) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    const f = { hit: [520, 780], miss: [300, 160], lvl: [520, 1040], foe: [220, 140], step: [200, 200], talk: [660, 660], catch: [400, 900] }[kind] || [400, 400];
    o.type = kind === 'miss' || kind === 'foe' ? 'sawtooth' : 'triangle';
    o.frequency.setValueAtTime(f[0], ac.currentTime); o.frequency.exponentialRampToValueAtTime(f[1], ac.currentTime + 0.18);
    g.gain.setValueAtTime(kind === 'talk' ? 0.02 : 0.07, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.25);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.26);
  } catch (e) {}
}
