/**
 * The description scan: everything the words mention should answer to the right commands.
 * It changes nothing and fails nothing. Run it with `SCAN=1`, and it writes `docs/scan-report.md`
 * and `docs/scan-checklist.html`, a page for marking what to leave alone and commenting:
 *
 *   SCAN=1 npx vitest run tests/scan.test.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { describe, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { resolveTarget } from '@/engine/keywords';
import { ROOM_WORDS, mobToTarget, objectToTarget } from '@/engine/targets';
import type { GameLocation, Target } from '@/models/types';

/** Words that name something a player could point at. New ones in new text belong here. */
const THINGS = words(`
  alcove altar animal ant antler apron arch archway arm armchair arrow ash axe axle badge badger bandage bar barrel
  barrier base basin basket bath beak beam beard beast bed beetle bell belt bench bib bird blade blind block blood
  blotter board boat body bone book boot bootlace bottle boulder bow box branch brazier bread breastplate brick
  broom bucket buckle bundle bung bush cabin cage candle candlestick cap carcass card cart case cask casket cat
  cauldron cave ceiling cellar chain chair chamber channel chart chest chimney chisel chunk cistern claw clapper
  cleaver cloak cloth club coat cobble cockroach cocoon coffer coin collar column concrete corner counter crack
  crate creature crown crumb crust cushion desk dice dirt disc dog door drain drainpipe drawer drawing drawstring
  dress drum dummy dust ear egg elbow eye eyebrow eyeglass face feather feeler fence fiddle figure finger fire
  fireplace fish fissure fist flag flagstone flame floodgate floor floorboard flour flower foam food foot footnote
  footprint forehead fountain fox frame fruit fungus furniture garbage gate glass gold goose grain granite grass
  grate grating grave gravel grille grub guard hair halberd hall hammer hand handle handwriting hare hat head
  headstone heap hearth hedge helmet hinge hive hole hook horn horse hound house husk ink insect iron item ivy jaw
  joint jug key keyhole king knee knife knot label ladder lake lamp lantern larder latch lawn leaf leather ledge
  ledger leg lens letter lever lid limb limestone lip lizard loaf lock locker mane map marble mark mask meal meat
  medal metal mist mite monocle mortar moss mound moustache mouth mud mule mural nail neck needle nest net notch
  note notebook notice oak oven overseer pack padlock page paint painting pan parapet patch path paving peg pen
  pencil picture pie piece pig pike pile pillar pillbug pincer pine pipe pit plank plant plate platform plinth
  pole pool porch post pot puddle purse quill rack rafter rag rat raven recess remains ribbon rib rim ring roach
  road robe rock roll roof root rope rubble rug rune rung sack sac saddle salt sand scale scar scorpion scratch
  seal seat shadow shaft shell shelf shield shirt shoe shoulder shutter sign signpost silk silt silver skeleton
  skin skull slab slime smear smoke snake snow soil soot soup spark spear spectacles spider spike spindle
  spiral stage staircase stair stairway stake stalagmite statue steam steel step stick stitch stone stool strap
  straw string stripe strongbox stump surface sword table tag tail tally tape tap teeth telephone thicket throne
  thumb tile tip toe toilet tongue tool tooth top torch towel tower track trail trap trapdoor tray treasure tree
  trough trunk tunnel twig uniform valve vault vermin vine visor vulture wagon waist wall water waterfall wax
  weapon web wedge weed well wheel whip whisker whistle winch window wine wing wire wolf wood word writing yard
`);

/** Things somebody could be wearing or holding, which a player may expect to get. */
const CARRIED = words(`
  apron arrow axe badge bell belt blade book bottle bow breastplate buckle candle candlestick cap card cleaver cloak
  club coat coin collar crown dress eyeglass halberd hammer hat helmet key knife lantern lens medal monocle necklace
  note notebook pack padlock pen purse ring robe rope saddle shield shirt shoe spear spectacles sword torch uniform
  weapon whip whistle
`);

/** Of what a text mentions, the verbs a player would reach for. */
const INVITES: [string, string][] = [
  ['read', 'sign signpost writing word note notebook letter ledger notice label page book rune plate tag map chart footnote'],
  ['drink from', 'water fountain pool trough well waterfall'],
  ['open', 'door gate chest box crate lid trapdoor coffer casket cask drawer shutter strongbox cage grate hatch locker'],
  ['climb', 'ladder tree rope vine ivy rung'],
  ['sit on', 'bench chair armchair bed stool throne seat'],
  ['turn', 'wheel valve winch crank spindle'],
  ['pull', 'lever chain rope drawstring'],
  ['ring', 'bell'],
  ['light', 'lamp lantern torch candle'],
  ['take', 'coin key note ring bottle jug candle knife tool feather'],
];

const VERBS = `smell sniff taste touch feel turn twist pry lift raise lower move climb jump swim dig kneel pray sit stand lie
  knock ring light burn extinguish pour fill empty wash clean wipe throw break kick press push pull shake spin wind
  tie untie feed pet kiss wake count measure weigh sharpen wave shout call sing play blow reach enter leave cross
  lean peer watch peek look listen read write draw tear cut squeeze crawl swing hang bury light wear drink eat taste`;

function words(list: string): Set<string> {
  return new Set(list.split(/\s+/).filter(Boolean));
}

const singular = (word: string): string | undefined =>
  [
    word,
    word.replace(/ies$/, 'y'),
    word.replace(/ves$/, 'f'),
    word.replace(/es$/, ''),
    word.replace(/s$/, ''),
    word === 'feet' ? 'foot' : word === 'knives' ? 'knife' : word === 'leaves' ? 'leaf' : word,
  ].find((each) => THINGS.has(each));

/** Turns of phrase that name nothing. */
const IDIOMS =
  /\b(as well|well (kept|worn|lit|past|over|before|beyond)|(at|to) the foot of|on foot|(at|to|on) the top of|(on the other|at|in) hand|hand-?written|in the face of|head(s|ing)? (back )?(north|south|east|west|up|down|off|out|into|toward)\w*|leaves (the|a|an|you|it)\b|by hand|word of)\b/g;

/** Found by reading, not by matching words. Take a line out once it is settled. */
const BY_HAND: [title: string, what: string, begins: string][] = [
];

/** The things a text names, as it names them. */
function mentioned(text: string): { said: string; thing: string }[] {
  const found = new Map<string, string>();
  for (const said of text.toLowerCase().replace(IDIOMS, ' ').split(/[^a-z-]+/)) {
    const thing = said && singular(said);
    if (thing && !found.has(thing)) found.set(thing, said);
  }
  return [...found].map(([thing, said]) => ({ said, thing }));
}

function targetsIn(room: GameLocation): Target[] {
  const targets: Target[] = [];
  for (const id of room.objects ?? []) {
    const object = world.objects[id];
    if (!object) continue;
    targets.push(objectToTarget(object));
    for (const item of object.contents ?? []) {
      const def = world.items[item];
      if (def) targets.push({ ...def, kind: 'item', ref: { type: 'item', id: def.id } });
    }
  }
  for (const id of room.mobs ?? []) if (world.mobs[id]) targets.push(mobToTarget(world.mobs[id]!));
  for (const exit of room.exits) {
    targets.push({ id: exit.label, name: exit.label, shortName: exit.label, keywords: exit.keywords, kind: 'exit', ref: { type: 'exit', id: exit.label } });
  }
  targets.push({ id: room.id, name: room.name, shortName: room.name, keywords: [...room.keywords, ...ROOM_WORDS], kind: 'location', ref: { type: 'location', id: room.id } });
  return targets;
}

const answers = (said: string, thing: string, targets: Target[]) =>
  [said, thing].some((word) => resolveTarget(word, targets).status !== 'none');

/** What typing this in that room says, with the monsters out of the way. */
function typed(room: string, command: string): string {
  const game = createGame({ seed: 1, startAt: room });
  for (const mob of Object.values(game.state.mobs)) mob.alive = false;
  const from = game.state.log.length;
  playTurn(game, command);
  return game.state.log.slice(from).filter((entry) => entry.kind !== 'player').map((entry) => entry.text).join(' ');
}

/** Asked in the game itself: parts and scenery answer now, as well as things. */
const refuses = (room: string, word: string) => typed(room, `examine ${word}`).includes('You do not see any');

const DIRECTIONS = ['north', 'south', 'east', 'west', 'up', 'down'];

describe.skipIf(!process.env.SCAN)('the description scan', () => {
  it('writes the report and the checklist', () => {
    const rooms = Object.values(world.locations);
    const missing: string[] = [];
    const inThings: string[] = [];
    const refused: string[] = [];
    const wayWrong: string[] = [];
    const wayUnsaid: string[] = [];
    const carried: string[] = [];
    const slips: string[] = [];
    /** What each line is about, in the game's own words, and the words in it to pick out. */
    const sources = new Map<string, { text: string; marks: string[] }>();
    const show = (line: string, text: string, marks: string[] = []) => {
      sources.set(line, { text, marks });
      return line;
    };
    const counts = new Map<string, number>();

    for (const room of rooms) {
      const targets = targetsIn(room);
      const own = `${room.description} ${room.lookText ?? ''} ${room.ambience ?? ''}`;
      const lost = mentioned(own).filter(({ said, thing }) => !answers(said, thing, targets) && refuses(room.id, said));
      for (const { thing } of lost) counts.set(thing, (counts.get(thing) ?? 0) + 1);
      if (lost.length) missing.push(show(`- **${room.name}** (\`${room.id}\`): ${lost.map((each) => each.said).join(', ')}`, own, lost.map((each) => each.said)));

      const invited = new Set<string>();
      for (const id of room.objects ?? []) {
        const object = world.objects[id];
        if (!object) continue;
        const inside = mentioned(object.description).filter(({ said, thing }) => !answers(said, thing, targets) && !object.hidden && refuses(room.id, said));
        if (inside.length) inThings.push(show(`- **${object.name}** in ${room.name}: ${inside.map((each) => each.said).join(', ')}`, object.description, inside.map((each) => each.said)));

        if (object.hidden) continue;
        const named = mentioned(object.shortName.split(' ').pop()!);
        for (const [verb, nouns] of INVITES) {
          const noun = named.find(({ thing }) => words(nouns).has(thing));
          if (!noun || invited.has(`${verb} ${id}`)) continue;
          invited.add(`${verb} ${id}`);
          const reply = typed(room.id, `${verb} ${object.shortName}`);
          if (/^You cannot |There is nothing to |You do not see any |is not something|does not (open|budge)/.test(reply)) {
            refused.push(show(`- ${room.name}: \`${verb} ${object.shortName}\` → "${reply.split(/ Perhaps| You could/)[0]!.slice(0, 90)}"`, `${room.description}\n${object.name}: ${object.description}`, [object.shortName]));
          }
        }
      }

      const said = `${room.description} ${room.lookText ?? ''}`.toLowerCase();
      const exits = new Set(room.exits.map((exit) => exit.label.toLowerCase()));
      const ghost = ['north', 'south', 'east', 'west'].filter((way) => new RegExp(`\\b${way}\\b`).test(said) && !exits.has(way));
      if (ghost.length) wayWrong.push(show(`- **${room.name}** (\`${room.id}\`) speaks of ${ghost.join(', ')}; its exits are ${[...exits].join(', ')}`, `${room.description}\n${room.lookText ?? ''}`, ghost));
      const unsaid = [...exits].filter((way) => DIRECTIONS.includes(way) && !new RegExp(`\\b${way}(ern|ward|wards)?\\b|\\b${way}(east|west)`).test(said));
      if (unsaid.length) wayUnsaid.push(show(`- **${room.name}** (\`${room.id}\`): ${unsaid.join(', ')}`, `${room.description}\n${room.lookText ?? ''}`));
    }

    for (const mob of Object.values(world.mobs)) {
      if (mob.id.includes('~')) continue;
      const text = `${mob.description} ${mob.roomText}`;
      const has = (mob.loot ?? []).map((id) => world.items[id]!).filter(Boolean);
      const held = mentioned(text).filter(
        ({ thing }) => CARRIED.has(thing) && !has.some((item) => [item.name, ...item.keywords].some((word) => word.toLowerCase().includes(thing))),
      );
      if (held.length) carried.push(show(`- **${mob.name}**: ${held.map((each) => each.said).join(', ')} (drops ${has.map((item) => item.name).join(', ') || 'nothing'})`, `${mob.description}\n${mob.roomText}`, held.map((each) => each.said)));
    }

    const everything: [string, string][] = [
      ...rooms.flatMap((room): [string, string][] => [[room.id, room.description], [room.id, room.lookText ?? '']]),
      ...Object.values(world.objects).map((each): [string, string] => [each.id, each.description]),
      ...Object.values(world.mobs).filter((mob) => !mob.id.includes('~')).map((each): [string, string] => [each.id, `${each.description} ${each.roomText}`]),
      ...Object.values(world.items).map((each): [string, string] => [each.id, each.description]),
    ];
    for (const [id, text] of everything) {
      const slip = text.match(/\b(the the|a a|of of|and and|to to|is is)\b|\ban? [,.]|  +|[^.]\.\.(?!\.)| [,.;]|\ba [aeio]\w+|\ban [bcdfgjklmnpqrstvwxz]\w+/i);
      if (slip) slips.push(show(`- \`${id}\`: "${text.slice(Math.max(0, slip.index! - 30), slip.index! + 40)}"`, text));
    }

    const unknown: string[] = [];
    const place = rooms.find((room) => room.id === 'calib-cistern')!;
    for (const verb of words(VERBS)) {
      const reply = typed(place.id, `${verb} valve`);
      if (reply.startsWith(`You cannot "${verb}`)) unknown.push(verb);
    }

    /** A line of a list above, as a card on the page: its name, the rest, and words that can be struck one by one. */
    type Card = { title: string; detail: string; words?: string[]; text?: string; marks?: string[] };
    const card = (line: string, chips: boolean): Card => {
      const bare = line.replace(/^- /, '').replace(/\*\*|`/g, '');
      const cut = bare.indexOf(': ');
      const title = cut > 0 ? bare.slice(0, cut) : bare;
      const rest = cut > 0 ? bare.slice(cut + 2) : '';
      const [list = '', tail = ''] = rest.split(/ (?=\(drops )/);
      return { ...sources.get(line), ...(chips ? { title, detail: tail, words: list.split(', ') } : { title, detail: rest }) };
    };
    const common = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([thing, n]) => `${thing} ${n}`).join(', ');
    const lists: { key: string; title: string; note: string; items: Card[] }[] = [
      { key: 'hand', title: 'Wrong or out of date', note: 'Found by reading.', items: BY_HAND.map(([title, detail, quote]) => ({ title, detail, text: Object.values(world.objects).find((each) => each.description.startsWith(quote))?.description })) },
      { key: 'verb', title: 'Words the game does not know at all', note: 'Typed at any thing, these are not understood. Tick the ones not worth teaching it.', items: unknown.map((verb) => ({ title: verb, detail: '' })) },
      { key: 'act', title: 'Things that refuse the obvious command', note: 'The thing is there, and the natural verb fails.', items: refused.map((line) => card(line, false)) },
      { key: 'mob', title: 'Monsters described with something they do not give', note: 'Which of these should a player be able to get, or at least look at?', items: carried.map((line) => card(line, true)) },
      { key: 'way', title: 'Directions with no exit', note: 'Some only describe the view.', items: wayWrong.map((line) => card(line, false)) },
      { key: 'exit', title: 'Exits the description leaves out', note: '', items: wayUnsaid.map((line) => card(line, false)) },
      { key: 'room', title: 'Rooms that mention what cannot be examined', note: `Most often: ${common}.`, items: missing.map((line) => card(line, true)) },
      { key: 'thing', title: 'Things whose own description mentions what cannot be examined', note: '', items: inThings.map((line) => card(line, true)) },
      { key: 'slip', title: 'Possible slips of the pen', note: '', items: slips.map((line) => card(line, false)) },
    ];
    const sections = lists
      .filter((section) => section.items.length)
      .map((section) => ({ ...section, items: section.items.map((item, at) => ({ id: `${section.key}-${at + 1}`, ...item })) }));

    writeFileSync(
      'docs/scan-report.md',
      [
        '# Description scan\n\nMade by `tests/scan.test.ts`. It matches words, so some lines are false alarms. Fix the words or the game.\n',
        ...sections.map(
          (section) =>
            `## ${section.title} (${section.items.length})\n\n${section.note}\n\n${section.items
              .map((item) => `- ${item.id} **${item.title}** ${[item.words?.join(', '), item.detail].filter(Boolean).join(' ')}`)
              .join('\n')}\n`,
        ),
      ].join('\n'),
    );
    const data = JSON.stringify(sections).replace(/</g, '\\u003c');
    writeFileSync('docs/scan-checklist.html', readFileSync('scripts/scan-page.html', 'utf8').replace('/*DATA*/[]', () => data));
  }, 600_000);
});
