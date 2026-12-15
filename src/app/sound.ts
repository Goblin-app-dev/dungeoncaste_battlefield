/**
 * Optional synthesized Web Audio SFX (zero external audio downloads).
 * Muted by default until the player enables sound in the header; remembered in localStorage.
 */

const KEY = 'watchtower-sound';

export type SoundCue =
  | 'hit' | 'crit' | 'miss' | 'arrowMiss' | 'arrowHit' | 'block' | 'shieldBreak'
  | 'foeMiss' | 'parry' | 'foeDeath' | 'kick' | 'bash' | 'drawBlade' | 'legendary'
  | 'drink' | 'hurt' | 'heal' | 'coin' | 'card' | 'level' | 'ui'
  | 'sfx_orc_bird_glitch_cutoff'
  | 'sfx_orc_unison_exhale'
  | 'sfx_orc_barrier_hum'
  | 'sfx_orc_rollback_glitch'
  | 'sfx_orc_chief_confused_grunt'
  | 'sfx_orc_lab_crackle';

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

/** The win music, which is grander over a boss or mini-boss. */
export function playVictoryChime(enabled = !isSoundMuted(), boss = false): void {
  if (!enabled) return;
  playAudioFile(boss ? '/audio/win-boss.mp3' : '/audio/win.mp3', 0.7);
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

const ARROW_MISS_CLIPS = ['/audio/arrow-miss-1.mp3', '/audio/arrow-miss-2.mp3', '/audio/arrow-miss-3.mp3'];

const BLOCK_CLIPS = ['/audio/shield-block-1.mp3', '/audio/shield-block-2.mp3', '/audio/shield-block-3.mp3'];

const FOE_MISS_CLIPS = ['/audio/foe-miss-1.mp3', '/audio/foe-miss-2.mp3'];

const PARRY_CLIPS = ['/audio/parry-1.mp3', '/audio/parry-2.mp3'];

const FOE_DEATH_CLIPS = ['/audio/foe-death-1.mp3', '/audio/foe-death-2.mp3'];

const KICK_CLIPS = ['/audio/kick-1.mp3', '/audio/kick-2.mp3', '/audio/kick-3.mp3'];

const COIN_CLIPS = ['/audio/coins-1.mp3', '/audio/coins-2.mp3'];

/** Every clip a fight can ask for, warmed together so none of them starts cold. */
const CLIP_URLS = ['/audio/win.mp3', '/audio/win-boss.mp3', ...COIN_CLIPS, '/audio/heal.mp3', '/audio/drink.mp3', '/audio/legendary.mp3', '/audio/draw-blade.mp3', '/audio/bash.mp3', ...KICK_CLIPS, ...FOE_DEATH_CLIPS, ...PARRY_CLIPS, ...FOE_MISS_CLIPS, '/audio/shield-break.mp3', ...BLOCK_CLIPS, '/audio/arrow-hit.mp3', ...ARROW_MISS_CLIPS, ...ATTACK_CLIPS, ...HURT_CLIPS, ...DEATH_CLIPS, '/audio/crit.mp3', '/audio/miss.mp3', '/audio/level-up.mp3'];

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
    case 'drink':
      playAudioFile('/audio/drink.mp3', 0.7);
      return;
    case 'heal':
      playAudioFile('/audio/heal.mp3', 0.65);
      return;
    case 'coin':
      playAudioFile(pickClip(COIN_CLIPS), 0.65);
      return;
    case 'legendary':
      playAudioFile('/audio/legendary.mp3', 0.75);
      return;
    case 'drawBlade':
      playAudioFile('/audio/draw-blade.mp3', 0.6);
      return;
    case 'bash':
      playAudioFile('/audio/bash.mp3', 0.65);
      return;
    case 'kick':
      playAudioFile(pickClip(KICK_CLIPS), 0.7);
      return;
    case 'foeDeath':
      playAudioFile(pickClip(FOE_DEATH_CLIPS), 0.7);
      return;
    case 'parry':
      playAudioFile(pickClip(PARRY_CLIPS), 0.7);
      return;
    case 'foeMiss':
      playAudioFile(pickClip(FOE_MISS_CLIPS), 0.6);
      return;
    case 'shieldBreak':
      playAudioFile('/audio/shield-break.mp3', 0.75);
      return;
    case 'block':
      playAudioFile(pickClip(BLOCK_CLIPS), 0.7);
      return;
    case 'arrowHit':
      playAudioFile('/audio/arrow-hit.mp3', 0.7);
      return;
    case 'arrowMiss':
      playAudioFile(pickClip(ARROW_MISS_CLIPS), 0.7);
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
    case 'card':
      tone(ac, 320, 620, 0.08, 'triangle', 0.1);
      break;
    case 'ui':
      tone(ac, 620, 540, 0.05, 'sine', 0.05);
      break;
    case 'sfx_orc_bird_glitch_cutoff':
      playAudioFile('/audio/sfx_orc_bird_glitch_cutoff.mp3', 0.72, () => {
        tone(ac, 2400, 3150, 0.11, 'sine', 0.07, 0.0);
        tone(ac, 2950, 2500, 0.09, 'sine', 0.07, 0.13);
        tone(ac, 880, 440, 0.14, 'square', 0.06, 0.23);
        tone(ac, 2600, 3250, 0.12, 'sine', 0.07, 0.4);
      });
      break;
    case 'sfx_orc_unison_exhale':
      playAudioFile('/audio/sfx_orc_unison_exhale.mp3', 0.72, () => {
        tone(ac, 140, 190, 0.35, 'triangle', 0.03, 0.0);
        tone(ac, 155, 205, 0.32, 'triangle', 0.03, 0.12);
        tone(ac, 130, 65, 0.65, 'sawtooth', 0.045, 0.52);
      });
      break;
    case 'sfx_orc_barrier_hum':
      playAudioFile('/audio/sfx_orc_barrier_hum.mp3', 0.65, () => {
        tone(ac, 62, 62, 0.75, 'sawtooth', 0.035, 0.0);
        tone(ac, 124, 122, 0.75, 'triangle', 0.025, 0.0);
      });
      break;
    case 'sfx_orc_rollback_glitch':
      playAudioFile('/audio/sfx_orc_rollback_glitch.mp3', 0.78, () => {
        tone(ac, 960, 180, 0.18, 'sawtooth', 0.08, 0.0);
        tone(ac, 240, 1420, 0.28, 'square', 0.07, 0.18);
        tone(ac, 1420, 420, 0.14, 'sawtooth', 0.06, 0.46);
        tone(ac, 1860, 1620, 0.12, 'triangle', 0.09, 0.62);
      });
      break;
    case 'sfx_orc_chief_confused_grunt':
      playAudioFile('/audio/sfx_orc_chief_confused_grunt.mp3', 0.75, () => {
        tone(ac, 155, 95, 0.16, 'sawtooth', 0.09, 0.0);
        tone(ac, 110, 135, 0.14, 'triangle', 0.07, 0.18);
      });
      break;
    case 'sfx_orc_lab_crackle':
      playAudioFile('/audio/sfx_orc_lab_crackle.mp3', 0.65, () => {
        tone(ac, 1180, 760, 0.06, 'square', 0.025, 0.0);
        tone(ac, 1420, 920, 0.05, 'square', 0.02, 0.16);
        tone(ac, 2600, 1900, 0.08, 'triangle', 0.025, 0.34);
      });
      break;
  }
}
