// Sparse sound cues made in code. No footsteps and nothing that loops unless music is switched on.
const Sound = {
  on: true, music: false, ac: null,
  start() { try { if (!this.ac) this.ac = new (window.AudioContext || window.webkitAudioContext)(); if (this.ac.state === 'suspended') this.ac.resume(); if (this.music) this.playMusic(); } catch (e) { } },
  note(f, at, len, vol = .08, type = 'triangle', to) { const a = this.ac; if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + len + .05); return o; },
  rumble(len = 1.6, vol = .22) { const a = this.ac; if (!a) return; const n = a.sampleRate * len, B = a.createBuffer(1, n, a.sampleRate), d = B.getChannelData(0); let v = 0; for (let i = 0; i < n; i++) { v = v * .98 + (Math.random() * 2 - 1) * .1; d[i] = v * Math.pow(1 - i / n, 1.6) * 3; } const s = a.createBufferSource(), g = a.createGain(); s.buffer = B; g.gain.value = vol; s.connect(g); g.connect(a.destination); s.start(); },
  play(k) {
    if (!this.on || !this.ac) return; const n = (...a) => this.note(...a);
    switch (k) {
      case 'clue': n(523, 0, .3); n(622, .09, .3); n(784, .18, .5); break;
      case 'big': n(392, 0, .4, .09); n(523, .12, .4, .09); n(659, .24, .4, .09); n(784, .36, .8, .1); break;
      case 'stir': n(150, 0, .13, .08, 'sine'); n(128, .15, .16, .08, 'sine'); break;
      case 'none': n(196, 0, .18, .05); break;
      case 'talk': n(440, 0, .12, .05); n(494, .07, .14, .05); break;
      case 'turn': n(110, 0, .22, .07, 'sine'); n(880, .02, .05, .02, 'square'); break;
      case 'phone': for (let i = 0; i < 6; i++) { n(1050, i * .07, .06, .035, 'square'); n(1320, i * .07 + .035, .05, .03, 'square'); } break;
      case 'bad': n(233, 0, 1.1, .09, 'sawtooth', 110); n(220, .02, 1.2, .07, 'sawtooth', 98); this.rumble(1.4, .2); break;
      case 'dark': n(300, 0, .8, .07, 'triangle', 45); this.rumble(1, .12); break;
      case 'gong': n(98, 0, 2.2, .13, 'sine'); n(147, 0, 1.8, .06, 'sine'); n(233, 0, 1.2, .03, 'sine'); break;
      case 'win': [262, 330, 392, 523, 659, 784].forEach((f, i) => n(f, i * .12, .6, .09)); break;
      case 'lose': [330, 311, 294, 220].forEach((f, i) => n(f, i * .28, .7, .09)); break;
    }
  },
  playMusic() {
    clearInterval(this.mt); if (!this.music || !this.ac) return; let i = 0; const T = { medieval: [[146.8, 146.8, 130.8, 110], [587, 0, 523, 587, 698, 0, 659, 587, 523, 0, 440, 0, 523, 0, 587, 0]], cyber: [[82.4, 82.4, 98, 73.4], [659, 0, 0, 659, 0, 784, 0, 0, 587, 0, 0, 587, 0, 494, 0, 0]] }[this.skin], bass = T ? T[0] : [110, 110, 87.3, 82.4], tune = T ? T[1] : [440, 0, 523, 0, 494, 0, 415, 0, 440, 0, 349, 0, 330, 0, 0, 0];
    this.mt = setInterval(() => { if (document.hidden) return; if (i % 4 === 0) this.note(bass[(i / 8 | 0) % 4], 0, .7, .035, 'triangle'); const f = tune[i % 16]; if (f && (i / 16 | 0) % 2 === 0) this.note(f / 2, 0, .9, .022, 'sine'); i++; }, 420);
  }
};
