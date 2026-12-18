/**
 * Optional synthesized Web Audio SFX (zero external audio downloads).
 * Muted by default until the player enables sound in the header; remembered in localStorage.
 */

const KEY = 'watchtower-sound';
const FIGHT_MUSIC_KEY = 'watchtower-fight-music';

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

export type CombatSoundCue = SoundCue | 'deathChord';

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

export function savedFightMusic(): boolean {
  try {
    return localStorage.getItem(FIGHT_MUSIC_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function setFightMusicEnabled(on: boolean): void {
  try {
    localStorage.setItem(FIGHT_MUSIC_KEY, on ? 'on' : 'off');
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
const FIGHT_MUSIC_CLIP = '/audio/fight-music.mp3';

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

/** Preloads fight music independently of the SFX master switch. */
export function warmFightMusic(): void {
  if (typeof window === 'undefined' || typeof Audio === 'undefined' || pools.has(FIGHT_MUSIC_CLIP)) return;
  try {
    const el = new Audio(FIGHT_MUSIC_CLIP);
    el.preload = 'auto';
    el.load();
    pools.set(FIGHT_MUSIC_CLIP, [el]);
  } catch {
    // A browser that will not preload simply plays cold.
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

/** Plays once at battle start; playback is not tied to the VS screen's lifetime. */
export function playFightMusic(enabled = true): void {
  if (enabled) playAudioFile(FIGHT_MUSIC_CLIP, 0.72);
}

export function stopFightMusic(): void {
  for (const el of pools.get(FIGHT_MUSIC_CLIP) ?? []) {
    if (el.paused) continue;
    el.pause();
    el.currentTime = 0;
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
  '/audio/violent-sword-slice.mp3',
  '/audio/freesound-sword-hit.mp3',
];
const HURT_CLIPS = ['/audio/hurt-1.mp3', '/audio/hurt-2.mp3'];
const DEATH_CLIPS = ['/audio/death-1.mp3', '/audio/death-2.mp3'];

const ARROW_MISS_CLIPS = ['/audio/arrow-miss-1.mp3', '/audio/arrow-miss-2.mp3', '/audio/arrow-miss-3.mp3'];

const MISS_CLIPS = [
  '/audio/miss-sword-swing.mp3',
  '/audio/miss-sword-sound-2.mp3',
  '/audio/miss-sword-sound-3.mp3',
  '/audio/miss-sword-slice-2.mp3',
  '/audio/miss-sword-slice-3.mp3',
  '/audio/violent-sword-slice.mp3',
];

const BLOCK_CLIPS = ['/audio/shield-block-1.mp3', '/audio/shield-block-2.mp3', '/audio/shield-block-3.mp3', '/audio/miss.mp3'];

const FOE_MISS_CLIPS = ['/audio/foe-miss-1.mp3', '/audio/foe-miss-2.mp3'];

const PARRY_CLIPS = ['/audio/parry-1.mp3', '/audio/parry-2.mp3', '/audio/parry-sword-hit.mp3'];

const FOE_DEATH_CLIPS = ['/audio/foe-death-1.mp3', '/audio/foe-death-2.mp3'];

const KICK_CLIPS = ['/audio/kick-1.mp3', '/audio/kick-2.mp3', '/audio/kick-3.mp3'];

const COIN_CLIPS = ['/audio/coins-1.mp3', '/audio/coins-2.mp3'];

const CRIT_CLIPS = ['/audio/crit.mp3', '/audio/critical-katana.mp3'];

export const ARROW_HIT_EVENT = 'dungeoncaste:arrow-hit-sound';

const ARROW_HIT_CLIPS = [
  { src: '/audio/arrow-hit.mp3', impactMs: 2450 },
  { src: '/audio/arrow-target-impact.mp3', impactMs: 0 },
  { src: '/audio/arrow-shot.mp3', impactMs: 400 },
];

/** Every clip a fight can ask for, warmed together so none of them starts cold. */
const CLIP_URLS = ['/audio/win.mp3', '/audio/win-boss.mp3', ...COIN_CLIPS, '/audio/heal.mp3', '/audio/drink.mp3', '/audio/legendary.mp3', '/audio/draw-blade.mp3', '/audio/bash.mp3', ...KICK_CLIPS, ...FOE_DEATH_CLIPS, ...PARRY_CLIPS, ...FOE_MISS_CLIPS, '/audio/shield-break.mp3', ...ARROW_HIT_CLIPS.map(({ src }) => src), ...ARROW_MISS_CLIPS, ...ATTACK_CLIPS, ...HURT_CLIPS, ...DEATH_CLIPS, '/audio/crit.mp3', '/audio/miss.mp3', '/audio/level-up.mp3'];

CLIP_URLS.push(...CRIT_CLIPS.filter((src) => !CLIP_URLS.includes(src)));
CLIP_URLS.push(...MISS_CLIPS);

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
      playAudioFile(pickClip(CRIT_CLIPS), 0.74, () => {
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
    case 'arrowHit': {
      const clip = ARROW_HIT_CLIPS[Math.floor(Math.random() * ARROW_HIT_CLIPS.length)]!;
      playAudioFile(clip.src, 0.7);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent<number>(ARROW_HIT_EVENT, { detail: clip.impactMs }));
      }
      return;
    }
    case 'arrowMiss':
      playAudioFile(pickClip(ARROW_MISS_CLIPS), 0.7);
      return;
    case 'miss':
      playAudioFile(pickClip(MISS_CLIPS), 0.62);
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
    case 'sfx_orc_unison_exhale':
    case 'sfx_orc_barrier_hum':
    case 'sfx_orc_rollback_glitch':
    case 'sfx_orc_chief_confused_grunt':
    case 'sfx_orc_lab_crackle':
      // Disabled for now until MP3s are added to public/audio/.
      break;
  }
}

function playCombatCue(cue: CombatSoundCue, enabled: boolean): void {
  if (cue === 'deathChord') playDeathChord(enabled);
  else playSound(cue, enabled);
}

/** Holds combat audio until the grid and its first beat are ready to present it. */
export class CombatSoundQueue {
  private cues: CombatSoundCue[] = [];

  play(cue: CombatSoundCue, enabled: boolean, ready: boolean): void {
    if (!enabled) return;
    if (ready) playCombatCue(cue, true);
    else this.cues.push(cue);
  }

  flush(enabled: boolean): void {
    const queued = this.cues.splice(0);
    for (const cue of queued) playCombatCue(cue, enabled);
  }

  clear(): void {
    this.cues = [];
  }
}
