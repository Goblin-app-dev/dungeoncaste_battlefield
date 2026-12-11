/**
 * Adapted from RanvierMUD/core (MIT, Copyright (c) Shawn Biddle and contributors).
 * See THIRD_PARTY_NOTICES.md.
 */
import { PARTY_LIMIT } from '../../src/net/protocol';
import type { Player } from '../realm';

export { PARTY_LIMIT };

/** People adventuring together, in the order they joined. */
export class Party extends Set<Player> {
  readonly invited = new Set<Player>();
  leader: Player;

  constructor(leader: Player) {
    super();
    this.leader = leader;
    this.add(leader);
  }

  override add(member: Player): this {
    super.add(member);
    member.party = this;
    this.invited.delete(member);
    return this;
  }

  /** Whoever has been in it longest leads if the leader goes. */
  override delete(member: Player): boolean {
    const was = super.delete(member);
    if (!was) return false;
    member.party = undefined;
    member.following = undefined;
    for (const other of this) if (other.following === member) other.following = undefined;
    if (this.leader === member) this.leader = [...this].find((each) => !each.bot) ?? member;
    return true;
  }

  disband(): void {
    for (const member of [...this]) this.delete(member);
    this.invited.clear();
  }
}
