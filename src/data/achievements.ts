import { worth } from '../models/character';
import type { AchievementDefinition, GameState, World } from '../models/types';
import { areas } from './areas';
import { mobs } from './mobs';

type Test = AchievementDefinition['done'];

const been = (id: string) => (state: GameState) => state.visited.includes(id);
const slain = (id: string) => (state: GameState) => (state.tally[`kill:${id}`] ?? 0) > 0;
const object = (id: string, key: string, value: string | boolean) => (state: GameState) =>
  state.objectStates[id]?.[key] === value;
const asked = (state: GameState) => state.tried?.filter((key) => key.startsWith('ask-')).length ?? 0;
const counted = (key: string) => (state: GameState) => state.tally[key] ?? 0;

const one = (level: number, id: string, name: string, hint: string, done: Test) => ({
  id,
  name,
  level,
  hint,
  done,
});

/**
 * Something counted over the life of a character, in three tiers. Counting never
 * waits for a level; `levels` only says when each tier may pay out, and each tier
 * shows itself once the one before it is done.
 */
function track(
  id: string,
  name: string,
  hint: string,
  count: (state: GameState, world: World) => number,
  goals: [number, number, number],
  levels: [number, number, number],
): AchievementDefinition[] {
  return goals.map((goal, index) => ({
    id: `${id}-${index + 1}`,
    name: `${name} ${'I'.repeat(index + 1)}`,
    level: levels[index]!,
    hint,
    after: index > 0 ? `${id}-${index}` : undefined,
    progress: (state, world) => [Math.min(count(state, world), goal), goal],
    done: (state, world) => count(state, world) >= goal,
  }));
}

/** Given every time, and kept off the list until it happens, so it names nothing ahead of time. */
const always = (id: string, name: string, done: Test, level = 1): AchievementDefinition => ({
  ...one(level, id, name, '', done),
  sure: true,
});

/** Killed by you, or by your group while you stood there. */
const down = (state: GameState, id: string) => slain(id)(state) || counted(`feat:${id}`)(state) > 0;
const anyDown = (rank: string) => (state: GameState) => mobs.some((mob) => mob.rank === rank && down(state, mob.id));

/** The area a character woke in is where they started, not something they found. */
const found = areas.map((area) =>
  always(`found:${area.title}`, `Found ${area.title}`, (state, world) => {
    const woke = world.locations[state.visited[0] ?? '']?.area;
    return woke !== area.title && state.visited.some((id) => world.locations[id]?.area === area.title);
  }),
);

const sureThings: AchievementDefinition[] = [
  ...found,
  always('first-mini-boss', 'Something Bigger', anyDown('mini-boss')),
  always('first-boss', 'Head of the Table', anyDown('boss')),
  ...mobs
    .filter((mob) => mob.rank === 'boss')
    .map((mob) => always(`fell:${mob.id}`, `The Fall of ${mob.name}`, (state) => down(state, mob.id))),
  always('twice-your-size', 'Twice Your Size', (state) => counted('feat:x2')(state) > 0),
  always('three-times-over', 'Three Times Over', (state) => counted('feat:x3')(state) > 0),
  always('four-times-over', 'Four Times Over', (state) => counted('feat:x4')(state) > 0),
  always('got-between', 'Got Between', (state) => counted('rescues')(state) > 0),
  ...Array.from({ length: 10 }, (_, index) => (index + 1) * 10).map((level) =>
    always(`level-${level}`, `Level ${level}`, (state) => state.character.level >= level, level),
  ),
];

/**
 * Each entry is worth one number card. A level's pool opens when that level is
 * reached and never closes, so nothing can be missed, and later pools ask for more:
 * bigger foes, more coin, longer counts.
 *
 * Entries marked `sure` are always given. Any other gets one chance when it comes true.
 *
 * `hint` is shown before it is done, so point at it without giving it away.
 * `done` reads the state as it is now; once true it is recorded for good.
 */
export const achievementPools: AchievementDefinition[] = [
  one(1, 'first-water', 'First Water', 'Something in the city never runs dry.', (state) =>
    Boolean(state.tried?.includes('drink:fountain')),
  ),
  one(1, 'over-the-threshold', 'Over the Threshold', 'A locked door, and a key not far from it.', been('hall')),
  one(1, 'what-was-kept', 'What Was Kept', 'A tower and a bell are carved on the lid.', object('chest', 'open', true)),
  one(1, 'first-blood', 'First Blood', 'Kill anything that can be killed.', (state) => counted('kills')(state) > 0),

  one(2, 'under-the-dust', 'Under the Dust', 'A child walked across the hall and did not walk back.', been('cellar')),
  one(2, 'steady-hands', 'Steady Hands', 'Some locks bite. Look before you touch.', (state) =>
    Object.values(state.objectStates).some((entry) => entry?.trap === 'disarmed'),
  ),
  one(2, 'someone-elses-post', "Someone Else's Post", 'A wall that is not quite solid, and a seal nobody broke.', (state) =>
    state.character.inventory.some(
      (entry) => entry.itemId === 'sealed-letter' && entry.state?.open === true,
    ),
  ),
  // Shared records: only one character can be first.
  one(2, 'first-of-its-kind', 'First of Its Kind', 'Kill something nobody has ever killed.', (state) =>
    state.firsts.some((key) => key.startsWith('kill:')),
  ),

  one(3, 'the-hunter-hunted', 'The Hunter, Hunted', 'It has been following you between the trees.', slain('hunter-spider')),
  one(3, 'cut-loose', 'Cut Loose', 'The shapes in the silk are not all empty.', object('cocooned-shapes', 'cut', true)),
  one(3, 'cold-hands', 'Cold Hands', 'A pool so still that nobody has reached into it.', object('drowned-purse', 'taken', true)),
  one(3, 'the-largest-yet', 'The Largest Yet', 'Strike the killing blow on the largest monster anyone has killed.', (state) =>
    counted('largestKills')(state) > 0,
  ),

  one(4, 'evensong', 'Evensong', 'The chapel still has a congregation of one.', slain('ghoul')),
  one(4, 'mercy', 'Mercy', 'You let it out. Now finish it.', slain('hollow-spider')),
  one(4, 'warm-to-the-touch', 'Warm to the Touch', 'One egg in the lair is not like the others.', object('amber-egg', 'taken', true)),

  one(5, 'the-web-falls-slack', 'The Web Falls Slack', 'Every thread in the forest leads to her.', slain('queen-spider')),
  one(5, 'no-door-unopened', 'No Door Unopened', 'The top of the tower, the bottom of it, the far end of the graves, and the heart of the web.', (state) =>
    ['upper', 'cellar', 'chapel', 'arachnos-lair'].every((id) => been(id)(state)),
  ),

  one(4, 'the-second-woodcutter', 'The Other Woodcutter', 'There is a cabin in Haon-Dor, and somebody is already in it.', slain('stranger-woodcutter')),
  one(5, 'top-of-the-oak', 'Top of the Oak', 'One tree in the forest is older than the road.', been('haon-oak-top')),
  one(6, 'do-not-wake', 'Do Not Wake', 'Something large sleeps in Haon-Dor. Wake it.', slain('brown-bear')),
  one(6, 'second-in-command', 'Second in Command', 'The goblins of the plain have officers.', slain('goblin-lieutenant')),
  one(7, 'two-heads', 'Two Heads', 'One of him argues. The other agrees.', slain('two-headed-jones')),
  one(8, 'no-more-war', 'No More War', 'The goblins on the plain do as one of them says.', slain('goblin-warlord')),
  one(9, 'down-the-drain', 'Down the Drain', 'She has the cleanest water in the sewer, and no guests.', slain('drain-hag')),
  one(10, 'who-turns-the-valves', 'Who Turns the Valves', 'Somebody keeps the city running, from below.', slain('valve-keeper')),
  one(11, 'the-diggers', 'The Diggers', 'The orcs are not digging for anything. Ask their chief.', slain('orc-chief')),
  one(12, 'the-unmaker', 'The Unmaker', 'Somebody is taking apart those who remember.', slain('elstar')),
  one(13, 'it-grows-back', 'It Grows Back', 'In the largest cave you have ever been in. Be quick.', slain('mine-troll')),
  one(14, 'the-end-of-the-tunnel', 'The End of the Tunnel', 'The last wall of the old mines is nearer than it was.', slain('tunnel-wurm')),
  one(15, 'please-wait', 'Please Wait', 'The dwarves have a sign about audiences, and somebody beside it.', slain('castle-champion')),
  one(16, 'the-queen-will-see-you', 'The Queen Will See You', 'She thinks that stone is safer.', slain('queen-under-stone')),
  one(17, 'the-same-scratch', 'The Same Scratch', 'There is another fountain, a long way out in the sand.', been('thalos-garden')),
  one(18, 'read-from-the-beginning', 'Read from the Beginning', 'Every window of one tower in Thalos is looking.', slain('many-eyed-overseer')),
  one(19, 'a-little-to-the-left', 'A Little to the Left', 'Four hundred years of practice, in one circle.', slain('drow-weaponsmaster')),
  one(20, 'ten-thousand-and-twenty-four', 'Ten Thousand and Twenty-Four', 'She remembers every world. Give her this one to remember.', slain('matron-who-remembers')),
  one(20, 'one-stone', 'One Stone', 'The fountain, the oasis, the garden, and the altar at the bottom of it all.', (state) =>
    ['desert-oasis', 'thalos-garden', 'drow-altar'].every((id) => been(id)(state)),
  ),

  // The first body got back is always worth a card.
  ...track('miniature-collector', 'Miniature Collector', 'Go back for what is left of you.', counted('corpses'), [1, 3, 10], [1, 3, 6]).map(
    (entry, index) => (index === 0 ? { ...entry, sure: true } : entry),
  ),
  // Firsts are far too many to be worth a card each, so they pay by the count.
  ...track('trailblazer', 'Trailblazer', 'Be the first of all to do something. Almost anything.', (state) => state.firsts.length, [10, 35, 80], [1, 3, 6]),
  ...track('good-listener', 'Good Listener', 'Ask people about things. Click someone, or type ask.', asked, [5, 20, 35], [1, 2, 5]),
  ...track('gravedigger', 'Gravedigger', 'Kills, of anything.', counted('kills'), [5, 25, 100], [1, 4, 8]),
  ...track('bigger-game', 'Bigger Game', 'The level of the strongest thing you have killed.', counted('strongest'), [3, 8, 15], [3, 8, 15]),
  ...sureThings,
  ...track('heavy-pockets', 'Heavy Pockets', 'Carry this much coin, or things worth it.', (state, world) => worth(world, state.character), [50, 250, 1000], [1, 4, 8]),
];
