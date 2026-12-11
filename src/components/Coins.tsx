import { money } from '../models/gear';

/** An amount of money, always in gold. */
export function Coins({ amount }: { amount: number }) {
  return <span className="coins">{money(amount)}</span>;
}
