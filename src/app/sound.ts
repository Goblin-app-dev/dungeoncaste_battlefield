/**
 * Optional synthesized Web Audio SFX (zero external audio downloads).
 * Muted by default until the player enables sound in the header; remembered in localStorage.
 */

const KEY = 'watchtower-sound';

export type SoundCue = 'hit' | 'crit' | 'miss' | 'hurt' | 'heal' | 'coin' | 'card' | 'level' | 'ui';

let ctx: AudioContext | null = null;

export function savedSound(): boolean {
  try {
    return localStorage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
}

export function setSoundEnabled(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    // Storage unavailable.
  }
}

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(
  ac: AudioContext,
  freq: number,
  endFreq: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0,
): void {
  const now = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(KEY) === 'off';
  } catch {
    return false;
  }
}

/** Lush modern harmonic shimmer note (soft detuned sine + airy bell overtone + warm pad). */
function modernChimeNote(
  ac: AudioContext,
  freq: number,
  duration: number,
  delay: number,
  gainPeak = 0.09,
): void {
  const now = ac.currentTime + delay;
  const master = ac.createGain();
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(5200, freq * 4.5), now);
  filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.4), now + duration);

  // Soft fundamental + slightly detuned warm unison + delicate octave shimmer.
  const specs: [OscillatorType, number, number][] = [
    ['sine', freq, 1.0],
    ['triangle', freq * 1.003, 0.35],
    ['sine', freq * 2, 0.22],
  ];

  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(gainPeak, now + 0.04);
  master.gain.exponentialRampToValueAtTime(gainPeak * 0.45, now + duration * 0.45);
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  filter.connect(master);
  master.connect(ac.destination);

  for (const [type, f, share] of specs) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(share, now);
    osc.connect(g);
    g.connect(filter);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }
}

/**
 * One small pool per clip. A fresh `Audio` per blow has to fetch and decode before it
 * makes a sound, which lands the hit a beat late; a warmed element plays at once.
 */
const pools = new Map<string, HTMLAudioElement[]>();
const POOL_SIZE = 3;

/** Fetches and decodes every combat clip, so the first blow of a fight is not the quiet one. */
export function warmSoundClips(): void {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return;
  for (const src of CLIP_URLS) {
    if (pools.has(src)) continue;
    try {
      const el = new Audio(src);
      el.preload = 'auto';
      el.load();
      pools.set(src, [el]);
    } catch {
      // A browser that will not preload simply plays cold.
    }
  }
}

/** Plays a bundled MP3 sound effect from `public/audio/`, falling back to Web Audio if blocked. */
function playAudioFile(src: string, volume = 0.72, fallback?: () => void): void {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    fallback?.();
    return;
  }
  try {
    const pool = pools.get(src) ?? [];
    let el = pool.find((each) => each.paused || each.ended);
    if (!el && pool.length < POOL_SIZE) {
      el = new Audio(src);
      el.preload = 'auto';
      pool.push(el);
    }
    el ??= pool[0];
    if (!el) {
      fallback?.();
      return;
    }
    pools.set(src, pool);
    el.volume = volume;
    el.currentTime = 0;
    const p = el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => fallback?.());
    }
  } catch {
    fallback?.();
  }
}

/** Plays the uploaded orchestral brass level-up fanfare (`public/audio/level-up.mp3`). */
export function playTrumpetFanfare(enabled = !isSoundMuted()): void {
  if (!enabled) return;
  playAudioFile('/audio/level-up.mp3', 0.75, () => {
    const ac = audio();
    if (!ac) return;
    modernChimeNote(ac, 587.33, 0.55, 0.02, 0.075);
    modernChimeNote(ac, 739.99, 0.6, 0.14, 0.075);
    modernChimeNote(ac, 880.0, 0.75, 0.27, 0.085);
    modernChimeNote(ac, 1174.66, 1.35, 0.42, 0.095);
  });
}

/** Subtle triumphant chord when clearing a combat encounter. */
export function playVictoryChime(enabled = !isSoundMuted()): void {
  if (!enabled) return;
  const ac = audio();
  if (!ac) return;
  modernChimeNote(ac, 523.25, 0.42, 0.0, 0.06);
  modernChimeNote(ac, 659.25, 0.5, 0.1, 0.06);
  modernChimeNote(ac, 783.99, 0.85, 0.21, 0.07);
}

const ATTACK_CLIPS = [
  '/audio/attack-1.mp3',
  '/audio/attack-2.mp3',
  '/audio/attack-3.mp3',
  '/audio/attack-4.mp3',
  '/audio/attack-5.mp3',
];
const HURT_CLIPS = ['/audio/hurt-1.mp3', '/audio/hurt-2.mp3'];
const DEATH_CLIPS = ['/audio/death-1.mp3', '/audio/death-2.mp3'];

/** Every clip a fight can ask for, warmed together so none of them starts cold. */
const CLIP_URLS = [...ATTACK_CLIPS, ...HURT_CLIPS, ...DEATH_CLIPS, '/audio/crit.mp3', '/audio/miss.mp3', '/audio/level-up.mp3'];

function pickClip(clips: string[]): string {
  return clips[Math.floor(Math.random() * clips.length)] ?? clips[0]!;
}

/** Plays one of the uploaded death screams when the player or a party member falls. */
export function playDeathChord(enabled = !isSoundMuted()): void {
  if (!enabled) return;
  playAudioFile(pickClip(DEATH_CLIPS), 0.72, () => {
    const ac = audio();
    if (!ac) return;
    modernChimeNote(ac, 220.0, 1.1, 0.0, 0.075);
    modernChimeNote(ac, 146.83, 1.7, 0.25, 0.085);
  });
}

export function playSound(cue: SoundCue, enabled: boolean): void {
  if (!enabled) return;
  switch (cue) {
    case 'hit':
      playAudioFile(pickClip(ATTACK_CLIPS), 0.65, () => {
        const ac = audio();
        if (ac) tone(ac, 170, 75, 0.09, 'triangle', 0.14);
      });
      return;
    case 'crit':
      playAudioFile('/audio/crit.mp3', 0.74, () => {
        const ac = audio();
        if (!ac) return;
        tone(ac, 260, 90, 0.14, 'sawtooth', 0.14);
        tone(ac, 520, 680, 0.12, 'triangle', 0.1, 0.03);
      });
      return;
    case 'miss':
      playAudioFile('/audio/miss.mp3', 0.62);
      return;
    case 'hurt':
      playAudioFile(pickClip(HURT_CLIPS), 0.7);
      return;
    case 'level':
      playTrumpetFanfare(true);
      return;
  }
  const ac = audio();
  if (!ac) return;
  switch (cue) {
    case 'heal':
      tone(ac, 440, 587, 0.14, 'sine', 0.09);
      tone(ac, 587, 740, 0.18, 'sine', 0.08, 0.08);
      break;
    case 'coin':
      tone(ac, 1280, 1680, 0.08, 'sine', 0.08);
      tone(ac, 1680, 2100, 0.11, 'sine', 0.07, 0.05);
      break;
    case 'card':
      tone(ac, 320, 620, 0.08, 'triangle', 0.1);
      break;
    case 'ui':
      tone(ac, 620, 540, 0.05, 'sine', 0.05);
      break;
  }
}
