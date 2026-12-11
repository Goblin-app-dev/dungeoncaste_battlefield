/**
 * STYLE V1. LOCKED: the owner approved it on 7 December 2026, from the chapel and the ghoul.
 *
 * Every picture in the game is made from this file plus one entry in subjects.mjs.
 * Do not tune it for a single picture: change that picture's subject or seed.
 * To change the look of the game, copy this file to style-v2.mjs and redraw everything,
 * so that two styles never sit side by side.
 */
export const VERSION = 'v1';

/** How it is drawn. Comes first, because the model weights the start of a prompt most. */
export const MEDIUM =
  'A rough charcoal and black ink sketch. Compressed charcoal scribbled in fast, overlapping, visible strokes, ' +
  'with loose broken black ink contour lines drawn over the top and grey charcoal dust smudged by hand between them. ' +
  'The marks are coarse and unfinished, strokes overrun the edges of things, and some areas are only a few angry lines.';

/** How it is lit, and how it feels. */
export const MOOD =
  'Grim, bleak and oppressive. The deepest shadows are heavy black charcoal with no detail in them, and between ' +
  'black and white lies a wide range of soft smudged mid greys. ' +
  'Large quiet areas are left empty, only flat grey charcoal haze with no lines in it, so the subject stands alone. ' +
  'One weak cold light comes from the upper left and only grazes the nearest rough surfaces. ' +
  'Everything is old, damp, cracked, worn and neglected. Something is wrong here.';

/** What keeps two pictures made years apart in the same book. */
export const FINISH =
  'Strictly black, white and neutral grey. The picture runs off all four sides, with no border, frame or margin. ' +
  'Hand drawn on rough paper by someone who was really there.';

/** One fixed camera per kind of picture. */
export const FRAMES = {
  room: {
    camera:
      'Wide view at the eye level of a person standing in the doorway, natural perspective. The place is deserted.',
    width: 1024,
    height: 416,
  },
  // For a creature whose body is the point: chosen by a subject's `frame`.
  whole: {
    camera:
      'The whole creature from head to paws with space around it, seen at a three-quarter angle, small enough that all of it fits, centred. ' +
      'Black scribbled charcoal close behind it thins out into empty grey haze at the sides.',
    width: 640,
    height: 640,
  },
  mob: {
    camera:
      'Head and upper body only, close and large, filling most of the height, cut off at the chest by the bottom edge, seen slightly from below, facing the viewer, centred. ' +
      'Black scribbled charcoal close behind it thins out into empty grey haze at the sides.',
    width: 640,
    height: 640,
  },
  map: {
    camera:
      'High bird’s-eye oblique cartographic view looking down across the whole landscape from above, with clear space between each landmark and no text, labels, or compass rose.',
    width: 1536,
    height: 1024,
  },
};

export function buildPrompt(subject) {
  return [MEDIUM, subject.scene, FRAMES[subject.frame ?? subject.kind].camera, MOOD, FINISH].join(' ');
}

/** The exact engine. The checksums make "the same model" a fact and not a hope. */
export const ENGINE = {
  program: { file: 'bin/sd-cli.exe', release: 'stable-diffusion.cpp master-1203-da1c031, win-cpu-x64' },
  files: {
    '--diffusion-model': 'flux-2-klein-4b-Q4_0.gguf',
    '--llm': 'Qwen3-4B-Q4_K_M.gguf',
    '--vae': 'flux2-klein-vae.safetensors',
  },
  sha256: {
    'sd-cpu.zip': '7f19e922fc5d0648b80db506397c6652e36d4eb1bef9564dc43fa270799d0827',
    'flux-2-klein-4b-Q4_0.gguf': 'd1023499ef3f2f82ff7c50e6778495195c1b6cc34835741778868428111f9ff4',
    'Qwen3-4B-Q4_K_M.gguf': 'f6f851777709861056efcdad3af01da38b31223a3ba26e61a4f8bf3a2195813a',
    'flux2-klein-vae.safetensors': 'ca70d2202afe6415bdbcb8793ba8cd99fd159cfe6192381504d6c4d3036e0f04',
  },
  settings: { '--steps': 4, '--cfg-scale': 1, '--sampling-method': 'euler' },
};
