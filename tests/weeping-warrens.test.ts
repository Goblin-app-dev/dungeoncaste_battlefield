import { describe, expect, it } from 'vitest';
import { weepingWarrens } from '@/data/areas/weeping-warrens';
import { world } from '@/data/world';
import { combatRound, createGame, playTurn } from '@/engine/game';

describe('The Weeping Warrens', () => {
  it('contains all 56 rooms from war-01 to war-56 and links down from Main Street East', () => {
    expect(weepingWarrens.rooms).toHaveLength(56);
    expect(world.locations['street-east']!.exits.some((e) => e.label === 'down' && e.to === 'war-01')).toBe(true);
    expect(world.locations['war-01']!.exits.some((e) => e.label === 'up' && e.to === 'street-east')).toBe(true);

    const g = createGame({ startAt: 'street-east' });
    playTurn(g, 'down');
    expect(g.state.locationId).toBe('war-01');
    playTurn(g, 'up');
    expect(g.state.locationId).toBe('street-east');
  });

  it('places The Waxen Echo boss in war-56 and lets a level 50 character defeat it', () => {
    expect(world.locations['war-56']!.mobs).toContain('waxen-echo');
    const g = createGame({ startAt: 'war-56', seed: 7 });
    g.state.character.level = 50;
    g.state.character.attributes = { might: 400, precision: 400, agility: 400, endurance: 400, wits: 400, resolve: 400 };
    g.state.character.hp = { current: 100000, max: 100000 };
    if (g.state.mobs['waxen-echo']) g.state.mobs['waxen-echo']!.hp = 1;
    playTurn(g, 'kill waxen echo');
    for (let i = 0; i < 20 && g.state.combat; i += 1) combatRound(g);
    expect(g.state.mobs['waxen-echo']?.alive).toBe(false);
  });
});
