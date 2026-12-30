/**
 * Kar Zirvesi Matematik 3D — Stüdyo Kalitesinde Polifonik Web Audio Müzik & Ses Motoru (v2)
 * Sıcak akor pedleri (Rhodes/Electric Piano), filtrelenmiş synth lead, yuvarlak sub-bass,
 * stereo yankı (ambiyans) ve dinamik kompresör ile pürüzsüz, kulak yormayan kış yarışma müzikleri.
 */
window.KarZirvesi = window.KarZirvesi || {};

window.KarZirvesi.Audio = (function () {
  let ctx = null;
  let compressor = null;
  let masterFilter = null;
  let musicBus = null;
  let sfxBus = null;
  let reverbSend = null;

  let musicEnabled = true;
  let sfxEnabled = true;
  let currentMode = 'none'; // 'none' | 'menu' | 'action' | 'quiz'
  let schedulerId = null;
  let nextNoteTime = 0;
  let currentStep = 0;

  // Nota frekans tablosu (Hz)
  const F = {
    F2: 87.31, G2: 98.00, A2: 110.00, B2: 123.47,
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51
  };

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();

      // Master zinciri: Warm Lowpass -> DynamicsCompressor -> Destination
      masterFilter = ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.value = 5400;
      masterFilter.Q.value = 0.6;

      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.006;
      compressor.release.value = 0.16;

      masterFilter.connect(compressor);
      compressor.connect(ctx.destination);

      // Yumuşak stereo yankı (ambiyans / derinlik)
      const delay = ctx.createDelay(0.6);
      delay.delayTime.value = 0.23;
      const fbFilter = ctx.createBiquadFilter();
      fbFilter.type = 'lowpass';
      fbFilter.frequency.value = 2100;
      const fbGain = ctx.createGain();
      fbGain.gain.value = 0.28;
      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.26;

      reverbSend = ctx.createGain();
      reverbSend.gain.value = 1.0;
      reverbSend.connect(delay);
      delay.connect(fbFilter);
      fbFilter.connect(fbGain);
      fbGain.connect(delay);
      fbFilter.connect(wetGain);
      wetGain.connect(masterFilter);

      musicBus = ctx.createGain();
      musicBus.gain.value = musicEnabled ? 0.34 : 0;
      musicBus.connect(masterFilter);
      musicBus.connect(reverbSend);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = sfxEnabled ? 0.46 : 0;
      sfxBus.connect(masterFilter);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Enstrüman 1: Sıcak Electric Piano / Rhodes Akoru
  function playPadChord(freqs, time, dur, vol = 0.09) {
    if (!ctx || !musicEnabled) return;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);
    filter.frequency.exponentialRampToValueAtTime(700, time + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.045);
    g.gain.exponentialRampToValueAtTime(vol * 0.65, time + dur * 0.55);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    filter.connect(g);
    g.connect(musicBus);

    freqs.forEach((f, idx) => {
      const o = ctx.createOscillator();
      o.type = idx % 2 === 0 ? 'sine' : 'triangle';
      o.frequency.setValueAtTime(f, time);
      o.detune.value = (idx - 1.5) * 3.5; // Sıcak koro derinliği
      o.connect(filter);
      o.start(time);
      o.stop(time + dur + 0.04);
    });
  }

  // Enstrüman 2: Yumuşak Kış Çelestası / Arp Pluck
  function playPluck(freq, time, dur, vol = 0.14, bright = 3200) {
    if (!ctx || !musicEnabled) return;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(bright, time);
    f.frequency.exponentialRampToValueAtTime(900, time + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.setValueAtTime(freq, time);

    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(freq * 2, time);
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;

    o1.connect(f);
    o2.connect(g2);
    g2.connect(f);
    f.connect(g);
    g.connect(musicBus);

    o1.start(time);
    o2.start(time);
    o1.stop(time + dur + 0.03);
    o2.stop(time + dur + 0.03);
  }

  // Enstrüman 3: Filtreli Sıcak Synth Lead (Yarışma Melodisi — asla çiğ değil!)
  function playWarmLead(freq, time, dur, vol = 0.13) {
    if (!ctx || !musicEnabled) return;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(2400, time);
    flt.frequency.exponentialRampToValueAtTime(1100, time + dur);
    flt.Q.value = 1.6;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.018);
    g.gain.exponentialRampToValueAtTime(vol * 0.55, time + dur * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    [-6, 6].forEach((det) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(freq, time);
      o.detune.value = det;
      o.connect(flt);
      o.start(time);
      o.stop(time + dur + 0.03);
    });

    flt.connect(g);
    g.connect(musicBus);
  }

  // Enstrüman 4: Yuvarlak Sub-Bass
  function playBass(freq, time, dur, vol = 0.24) {
    if (!ctx || !musicEnabled) return;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(420, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, time);
    o.connect(flt);
    flt.connect(g);
    g.connect(musicBus);
    o.start(time);
    o.stop(time + dur + 0.03);
  }

  // Enstrüman 5: Yumuşak Stüdyo Davul & Kızak Zili
  function playKick(time, vol = 0.34) {
    if (!ctx || !musicEnabled) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(125, time);
    o.frequency.exponentialRampToValueAtTime(44, time + 0.11);
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);
    o.connect(g);
    g.connect(musicBus);
    o.start(time);
    o.stop(time + 0.16);
  }

  function playNoiseHit(time, dur, freq, q, vol, target = 'music') {
    if (!ctx) return;
    if (target === 'music' && !musicEnabled) return;
    if (target === 'sfx' && !sfxEnabled) return;
    const bufLen = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(freq, time);
    flt.Q.value = q;

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    src.connect(flt);
    flt.connect(g);
    g.connect(target === 'music' ? musicBus : sfxBus);
    src.start(time);
    src.stop(time + dur + 0.02);
  }

  // 3 Profesyonel Aranjman (16'lık / 8'lik adımlarla)
  const ARRANGEMENTS = {
    menu: {
      stepSec: 0.24,
      len: 32,
      chords: {
        0:  [F.C4, F.E4, F.G4, F.B4],   // Cmaj7
        8:  [F.A3, F.C4, F.E4, F.G4],   // Am7
        16: [F.F3, F.A3, F.C4, F.E4],   // Fmaj7
        24: [F.G3, F.B3, F.D4, F.F4]    // G7
      },
      arp: [
        F.G4, F.C5, F.E5, F.G5, F.E5, F.C5, F.B4, 0,
        F.E4, F.A4, F.C5, F.E5, F.C5, F.A4, F.G4, 0,
        F.A4, F.C5, F.E5, F.A5, F.G5, F.E5, F.C5, 0,
        F.G4, F.B4, F.D5, F.G5, F.F5, F.D5, F.B4, 0
      ],
      bass: [
        F.C3, 0, 0, 0, F.G2, 0, 0, 0,
        F.A2, 0, 0, 0, F.E3, 0, 0, 0,
        F.F2, 0, 0, 0, F.C3, 0, 0, 0,
        F.G2, 0, 0, 0, F.D3, 0, 0, 0
      ]
    },
    action: {
      stepSec: 0.145, // Canlı 104–110 BPM yarış temposu
      len: 32,
      chords: {
        0:  [F.C4, F.E4, F.G4],
        8:  [F.G3, F.B3, F.D4],
        16: [F.A3, F.C4, F.E4],
        24: [F.F3, F.A3, F.C4],
        28: [F.G3, F.B3, F.D4]
      },
      lead: [
        F.G5, 0, F.E5, F.G5, F.C6, 0, F.B5, F.A5,
        F.G5, 0, F.D5, F.G5, F.B5, 0, F.A5, F.G5,
        F.E5, 0, F.A5, F.G5, F.E5, F.D5, F.C5, 0,
        F.F5, 0, F.A5, F.G5, F.D5, F.G5, F.B5, 0
      ],
      bass: [
        F.C3, 0, F.C3, 0, F.G2, 0, F.C3, 0,
        F.G2, 0, F.G2, 0, F.D3, 0, F.G2, 0,
        F.A2, 0, F.A2, 0, F.E3, 0, F.A2, 0,
        F.F2, 0, F.F2, 0, F.G2, 0, F.G2, 0
      ]
    },
    quiz: {
      stepSec: 0.22,
      len: 16,
      chords: {
        0: [F.A3, F.C4, F.E4],
        8: [F.F3, F.A3, F.C4],
        12: [F.G3, F.B3, F.D4]
      },
      arp: [
        F.E5, 0, F.C5, 0, F.A4, 0, F.E5, 0,
        F.F5, 0, F.C5, 0, F.D5, 0, F.B4, 0
      ],
      bass: [
        F.A2, 0, 0, F.E3, F.A2, 0, 0, 0,
        F.F2, 0, 0, F.C3, F.G2, 0, F.B2, 0
      ]
    }
  };

  function scheduleStep(step, time) {
    const arr = ARRANGEMENTS[currentMode];
    if (!arr) return;
    const i = step % arr.len;

    if (arr.chords && arr.chords[i]) {
      playPadChord(arr.chords[i], time, arr.stepSec * (currentMode === 'action' ? 6.5 : 7.5), currentMode === 'action' ? 0.08 : 0.11);
    }

    if (currentMode === 'menu') {
      if (arr.arp[i]) playPluck(arr.arp[i], time, 0.42, 0.11, 2800);
      if (arr.bass[i]) playBass(arr.bass[i], time, 0.65, 0.2);
      if (i % 8 === 0) playNoiseHit(time, 0.06, 5800, 3.0, 0.03, 'music'); // Yumuşak kar zili
    } else if (currentMode === 'action') {
      if (arr.lead[i]) playWarmLead(arr.lead[i], time, 0.24, 0.11);
      if (arr.lead[i] && i % 4 === 0) playPluck(arr.lead[i], time, 0.22, 0.08, 3400);
      if (arr.bass[i]) playBass(arr.bass[i], time, 0.24, 0.26);
      if (i % 4 === 0) playKick(time, 0.34);
      if (i % 4 === 2) playNoiseHit(time, 0.075, 1600, 1.2, 0.11, 'music'); // Yumuşak fırça trampet
      if (i % 2 === 1) playNoiseHit(time, 0.035, 6200, 2.5, 0.045, 'music'); // Hafif shaker / zil
    } else if (currentMode === 'quiz') {
      if (arr.arp[i]) playPluck(arr.arp[i], time, 0.28, 0.12, 2200);
      if (arr.bass[i]) playBass(arr.bass[i], time, 0.36, 0.2);
      if (i % 2 === 0) playNoiseHit(time, 0.02, 3400, 2.2, 0.04, 'music'); // Nazik yarışma saati
    }
  }

  function scheduler() {
    if (!ctx || !musicEnabled || currentMode === 'none') return;
    const arr = ARRANGEMENTS[currentMode];
    if (!arr) return;
    while (nextNoteTime < ctx.currentTime + 0.14) {
      scheduleStep(currentStep, nextNoteTime);
      nextNoteTime += arr.stepSec;
      currentStep = (currentStep + 1) % arr.len;
    }
  }

  function setMusicMode(mode) {
    if (currentMode === mode && schedulerId) return;
    currentMode = mode;
    if (schedulerId) {
      clearInterval(schedulerId);
      schedulerId = null;
    }
    currentStep = 0;
    if (mode !== 'none' && musicEnabled) {
      const c = ensureContext();
      if (c) {
        nextNoteTime = c.currentTime + 0.04;
        schedulerId = setInterval(scheduler, 40);
      }
    }
  }

  function toggleMusic(forceVal) {
    musicEnabled = typeof forceVal === 'boolean' ? forceVal : !musicEnabled;
    if (musicBus && ctx) {
      musicBus.gain.setTargetAtTime(musicEnabled ? 0.34 : 0, ctx.currentTime, 0.05);
    }
    if (musicEnabled && currentMode !== 'none' && !schedulerId) {
      setMusicMode(currentMode);
    } else if (!musicEnabled && schedulerId) {
      clearInterval(schedulerId);
      schedulerId = null;
    }
    return musicEnabled;
  }

  function toggleSfx(forceVal) {
    sfxEnabled = typeof forceVal === 'boolean' ? forceVal : !sfxEnabled;
    if (sfxBus && ctx) {
      sfxBus.gain.setTargetAtTime(sfxEnabled ? 0.46 : 0, ctx.currentTime, 0.05);
    }
    return sfxEnabled;
  }

  // Yumuşak & Pürüzsüz Ses Efektleri (SFX)
  function sfxTone(freq, dur, type = 'sine', vol = 0.24, delay = 0, slideTo = null) {
    const c = ensureContext();
    if (!c || !sfxEnabled) return;
    const now = c.currentTime + delay;
    const o = c.createOscillator();
    const flt = c.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 3400;
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, now);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), now + dur);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    o.connect(flt);
    flt.connect(g);
    g.connect(sfxBus);
    o.start(now);
    o.stop(now + dur + 0.03);
  }

  const sfx = {
    click() {
      sfxTone(540, 0.06, 'sine', 0.18, 0, 720);
    },
    lane() {
      const c = ensureContext();
      if (c) playNoiseHit(c.currentTime, 0.08, 1600, 1.5, 0.14, 'sfx');
      sfxTone(360, 0.07, 'triangle', 0.11, 0, 480);
    },
    jump() {
      sfxTone(300, 0.18, 'sine', 0.24, 0, 660);
      sfxTone(450, 0.14, 'triangle', 0.12, 0.03, 780);
    },
    throwSnowball() {
      const c = ensureContext();
      if (c) playNoiseHit(c.currentTime, 0.09, 2400, 1.6, 0.16, 'sfx');
      sfxTone(520, 0.11, 'sine', 0.15, 0, 260);
    },
    targetHit() {
      const c = ensureContext();
      if (c) playNoiseHit(c.currentTime, 0.1, 1400, 1.2, 0.2, 'sfx');
      sfxTone(659.25, 0.12, 'triangle', 0.22, 0);
      sfxTone(987.77, 0.18, 'sine', 0.22, 0.05);
    },
    crystal(combo = 1) {
      const base = 523.25 * Math.pow(1.055, Math.min(combo, 10));
      sfxTone(base, 0.12, 'sine', 0.2, 0);
      sfxTone(base * 1.5, 0.18, 'triangle', 0.15, 0.04);
    },
    obstacle() {
      const c = ensureContext();
      if (c) playNoiseHit(c.currentTime, 0.16, 700, 1.0, 0.22, 'sfx');
      sfxTone(170, 0.22, 'triangle', 0.28, 0, 65);
    },
    gate() {
      sfxTone(523.25, 0.14, 'sine', 0.22, 0);
      sfxTone(659.25, 0.14, 'sine', 0.22, 0.07);
      sfxTone(783.99, 0.26, 'triangle', 0.24, 0.14);
    },
    boost() {
      const c = ensureContext();
      if (c) playNoiseHit(c.currentTime, 0.25, 2800, 1.4, 0.18, 'sfx');
      sfxTone(380, 0.28, 'triangle', 0.2, 0, 880);
    },
    correct() {
      [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) =>
        sfxTone(n, idx === 3 ? 0.38 : 0.15, idx === 3 ? 'sine' : 'triangle', 0.24, idx * 0.075)
      );
    },
    wrong() {
      sfxTone(310, 0.18, 'triangle', 0.2, 0, 240);
      sfxTone(235, 0.26, 'sine', 0.22, 0.12, 175);
    },
    victory() {
      const notes = [F.C5, F.E5, F.G5, F.B5, F.C6];
      notes.forEach((n, idx) => sfxTone(n, idx === 4 ? 0.55 : 0.16, 'triangle', 0.26, idx * 0.1));
    }
  };

  return {
    unlock: ensureContext,
    setMusicMode,
    toggleMusic,
    toggleSfx,
    isMusicOn: () => musicEnabled,
    isSfxOn: () => sfxEnabled,
    sfx
  };
})();
