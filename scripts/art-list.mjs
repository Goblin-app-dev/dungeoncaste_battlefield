/**
 * Writes docs/art-needed.md: every picture the game asks for and does not have, with what to draw.
 * The same rooms and faces go to art/missing.json, which `generate-art.mjs --missing` draws from.
 *
 *   node scripts/art-list.mjs
 *
 * Run it after adding rooms, monsters or pictures. A drawn file drops off the list by itself. What to draw comes
 * from art/subjects.mjs, then art/briefs.mjs, then the game's own words with the directions and filler taken out.
 */
import { existsSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';
import { FACE_BRIEFS, REPAINT, ROOM_BRIEFS } from '../art/briefs.mjs';
import { FINISH, FRAMES, MEDIUM, MOOD } from '../art/style-v1.mjs';
import { SUBJECTS } from '../art/subjects.mjs';

const WAYS = /\b(north|south|east|west|northeast|northwest|southeast|southwest|up|down|upward|downward)\b/i;
const FILLER = /\b(watch(es)? the way closely|Signs of past skirmishes|Only by felling|Take out all three|Silencing all three|Destroying all three|Until (both|it)|While either|Destroy both|Bring (down both|him down)|If Thrym falls|Conventional blows|Steel glances|only fire|Only fire|shrugs off steel|LIST, BUY|arena waves|Matched dead-even|Defeat the final wave)\b/;
const sentences = (text) => text.match(/[^.!?]+[.!?]+["”’)]*\s*/g)?.map((each) => each.trim()) ?? [text];
/** A short sentence that only says where the doors are tells an artist nothing. */
const roomWords = (text) =>
  sentences(text).filter((each, index) => index === 0 || !WAYS.test(each) || each.split(/\s+/).length > 23).join(' ');
const faceWords = (text) => sentences(text).filter((each, index) => index === 0 || !FILLER.test(each)).join(' ');

const server = await createServer({ cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const load = (path) => server.ssrLoadModule(path);
  const { areas } = await load('/src/data/areas/index.ts');
  const { mobs } = await load('/src/data/mobs.ts');
  const { world } = await load('/src/data/world.ts');
  const { AREA_MAPS } = await load('/src/data/areaMaps.ts');
  const { ITEM_ICON_FILE } = await load('/src/data/itemIcons.ts');
  const { SKILL_ICON_FILE } = await load('/src/data/skillIcons.ts');
  const { ACTIVE_SKILLS } = await load('/src/data/skills.ts');

  const drawn = (folder, id) => existsSync(`public/images/${folder}/${id}.jpg`);
  const subject = (id, kind) => (SUBJECTS[id]?.kind === kind ? SUBJECTS[id].scene : undefined);
  const roomScene = (room) => subject(room.id, 'room') ?? ROOM_BRIEFS[room.id] ?? roomWords(room.description);
  const faceScene = (each) => subject(each.id, 'mob') ?? FACE_BRIEFS[each.id] ?? faceWords(each.description);
  const line = (id, name, scene) => `- \`${id}.jpg\` — **${name}.** ${scene}`;

  const homes = new Map();
  for (const area of areas)
    for (const room of area.rooms)
      for (const id of [...(room.mobs ?? []), ...(room.objects ?? [])]) homes.set(id.split('~')[0], area.title);
  /** Under a heading for each area, in the order the areas are listed. */
  const byArea = (entries) =>
    [...areas.map((area) => area.title), 'Elsewhere'].flatMap((title) => {
      const own = entries.filter((each) => (each.area ?? 'Elsewhere') === title);
      return own.length ? [`### ${title}`, '', ...own.map((each) => each.text), ''] : [];
    });

  const rooms = areas.flatMap((area) =>
    area.rooms.filter((room) => !drawn('rooms', room.id)).map((room) => ({ area: area.title, text: line(room.id, room.name, roomScene(room)) })));
  const faces = mobs
    .filter((mob) => !mob.id.includes('~') && !drawn('mobs', mob.id))
    .map((mob) => ({ area: homes.get(mob.id), text: line(mob.id, mob.name, faceScene(mob)) }));
  const people = Object.values(world.objects)
    .filter((each) => each.kind === 'npc' && !drawn('people', each.id))
    .map((each) => ({ area: homes.get(each.id), text: line(each.id, each.name, faceScene(each)) }));
  const repaint = Object.entries(REPAINT).map(([id, was]) => {
    const room = world.locations[id];
    return line(id, room.name, `Drawn when it was "${was}". Now: ${roomWords(room.description)}`);
  });
  const maps = areas
    .filter((area) => !AREA_MAPS[area.title] && !AREA_MAPS[area.title.toLowerCase()])
    .map((area) => {
      const place = (axis) => {
        const all = area.rooms.map((room) => room.map[axis]);
        const [low, high] = [Math.min(...all), Math.max(...all)];
        return (room) => (high === low ? 50 : Math.round(10 + (80 * (room.map[axis] - low)) / (high - low)));
      };
      const [x, y] = [place('x'), place('y')];
      const file = area.title.toLowerCase().replace(/^the /, '').replace(/['’]/g, '').replace(/[^a-z]+/g, '-');
      const marks = area.rooms.map((room) => `${room.name} (${x(room)}, ${y(room)})`).join('; ');
      return `- \`${file}.jpg\` — **${area.title}.** ${area.rooms.length} landmarks, each at percent across and percent down: ${marks}.`;
    });
  const icons = Object.values(world.items)
    .filter((item) => !item.miniature && !(ITEM_ICON_FILE[item.id] && existsSync(`public/images/items/${ITEM_ICON_FILE[item.id]}`)))
    .map((item) => `- \`${item.id}.webp\` — **${item.name}.** ${item.description}`);
  // One icon often serves several items. The first keeps it; the rest would each be better with their own.
  const taken = new Set();
  const shared = Object.values(world.items).filter((item) => {
    const file = ITEM_ICON_FILE[item.id];
    if (!file || !taken.has(file)) return void (file && taken.add(file));
    return true;
  }).map((item) => `- \`${item.id}.webp\` — **${item.name}.** ${item.description}`);
  const skills = ACTIVE_SKILLS.filter((skill) => !SKILL_ICON_FILE[skill.name]).map((skill) => `- **${skill.name}.** ${skill.does}`);

  const out = `# Art still needed

Written by \`node scripts/art-list.mjs\`: do not edit it by hand. To change what a picture should show, change \`art/briefs.mjs\`
and run it again. Everything here plays with a stand-in picture until its own file is in place under the name given.

| What | How many | Size | Folder |
| --- | --- | --- | --- |
| Room pictures | ${rooms.length} | 1024×416 | public/images/rooms/ |
| Monster portraits | ${faces.length} | 640×640 | public/images/mobs/ |
| People portraits | ${people.length} | 640×640 | public/images/people/ |
| Zone maps | ${maps.length} | 1536×1024 | public/images/maps/ |
| Item icons | ${icons.length} | 128×128 | public/images/items/ |
| Item icons that borrow another item's (optional) | ${shared.length} | 128×128 | public/images/items/ |
| Skill icons | ${skills.length} | 128×128 | public/images/skills/ |
| Rooms to check, perhaps redraw | ${repaint.length} | 1024×416 | public/images/rooms/ |

## How to ask for one

Give the style, then the entry's own text, then the camera for its kind, then the mood and finish. The style is locked
(\`art/style-v1.mjs\`), so that every picture belongs to the same book.

- **Style:** ${MEDIUM}
- **Camera, rooms:** ${FRAMES.room.camera} Leave out any person or monster the text mentions: the game draws those on top.
- **Camera, monsters and people:** ${FRAMES.mob.camera}
- **Camera, zone maps:** ${FRAMES.map.camera}
- **Mood:** ${MOOD}
- **Finish:** ${FINISH}

## Room pictures

${byArea(rooms).join('\n')}
## Monster portraits

${byArea(faces).join('\n')}
## People portraits

${byArea(people).join('\n')}
## Zone maps

The numbers come from where the rooms are in the game. A finished map also needs its pins in \`src/data/areaMaps.ts\`.

${maps.join('\n')}
- \`midennir.jpg\` — **Already drawn, but incomplete.** It shows the cave mouths only: no interiors for the drill hall or the warlord's headquarters.

## Item icons

One object, centred, on a transparent background. An icon also needs a line in \`src/data/itemIcons.ts\`.

${icons.join('\n')}
${skills.length ? `\n## Skill icons\n\n${skills.join('\n')}\n` : ''}
## Item icons that borrow another item's

These have a picture already, but it is also some other item's. Optional, and best done last.

${shared.join('\n')}

## Rooms to check

These have a picture, drawn before the room was renamed and rewritten. Redraw any that no longer fits.

${repaint.join('\n')}
`;
  writeFileSync('docs/art-needed.md', out);
  // Rooms and monsters can share an id, so each is named by its folder too. Something already in subjects.mjs keeps its seed and frame.
  const entry = (folder, id, kind, scene) => [`${folder}/${id}`, { seed: 1, ...(SUBJECTS[id]?.kind === kind ? SUBJECTS[id] : {}), kind, folder, scene }];
  const queue = Object.fromEntries(
    areas.flatMap((area) => {
      const here = new Set(area.rooms.flatMap((room) => [...(room.mobs ?? []), ...(room.objects ?? [])]).map((id) => id.split('~')[0]));
      return [
        ...area.rooms.filter((room) => !drawn('rooms', room.id)).map((room) => entry('rooms', room.id, 'room', roomScene(room))),
        ...mobs.filter((mob) => here.has(mob.id) && !drawn('mobs', mob.id)).map((mob) => entry('mobs', mob.id, 'mob', faceScene(mob))),
        ...[...here].map((id) => world.objects[id]).filter((each) => each?.kind === 'npc' && !drawn('people', each.id)).map((each) => entry('people', each.id, 'mob', faceScene(each))),
      ];
    }),
  );
  writeFileSync('art/missing.json', `${JSON.stringify(queue, null, 2)}\n`);
  console.log('queue', Object.keys(queue).length);
  console.log({ rooms: rooms.length, faces: faces.length, people: people.length, maps: maps.length, icons: icons.length, shared: shared.length, skills: skills.length, repaint: repaint.length });
} finally {
  await server.close();
}
