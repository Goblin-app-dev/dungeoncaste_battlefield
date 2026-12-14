import { known } from '../engine/lore';
import { useState } from 'react';
import { banked, savings } from '../engine/bank';
import { purse } from '../engine/shop';
import { spareQty } from '../models/character';
import { COINS, money } from '../models/gear';
import type { GuildPurse } from '../net/protocol';
import type { GameState, InventoryEntry, World } from '../models/types';

interface BankFormProps {
  world: World;
  state: GameState;
  /** The guild's bank, for a member. */
  guild?: GuildPurse;
  onCommand: (command: string) => void;
}

export function BankForm({ world, state, guild, onCommand }: BankFormProps) {
  const [amount, setAmount] = useState('');
  const [shared, setShared] = useState(false);
  const ours = shared && guild;
  const say = (words: string) => onCommand(ours ? `guild ${words}` : words);
  const coins = ours ? guild.coins : savings(state);
  const stored = ours ? guild.items : banked(state);
  const sum = Number(amount);
  const sides = [
    ['deposit', purse(state)],
    ['withdraw', coins],
  ] as const;

  const carried: InventoryEntry[] = state.character.inventory.flatMap((entry) => {
    const item = world.items[entry.itemId];
    if (!item || entry.itemId === COINS || item.keyFor) return [];
    const spare = spareQty(state.character, item);
    return spare > 0 ? [{ itemId: entry.itemId, qty: spare }] : [];
  });

  const list = (title: string, verb: 'deposit' | 'withdraw', entries: InventoryEntry[]) => (
    <>
      <h4>{title}</h4>
      {entries.length === 0 ? (
        <p className="muted">Nothing.</p>
      ) : (
        <div className="topics">
          {entries.map(({ itemId, qty }) => {
            const item = world.items[itemId];
            if (!item) return null;
            return (
              <button key={itemId} type="button" onClick={() => say(`${verb} ${item.shortName}`)}>
                {verb} {known(item).name}
                {qty > 1 && ` (of ${qty})`}
              </button>
            );
          })}
        </div>
      )}
    </>
  );

  return (
    <>
      <h3>Bank</h3>
      {guild && (
        <div className="topics" role="group" aria-label="Whose bank">
          <button type="button" aria-pressed={!shared} onClick={() => setShared(false)}>
            Yours
          </button>
          <button type="button" aria-pressed={shared} onClick={() => setShared(true)}>
            {guild.name}
          </button>
        </div>
      )}
      <p className="muted" role="status">
        {ours ? `${guild.name} has` : 'You have'} {money(coins)} in the bank. You have {money(purse(state))} on you.
      </p>
      <label className="bank">
        Amount
        <input
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
      </label>
      <div className="topics">
        {sides.map(([verb, most]) => (
          <button
            key={verb}
            type="button"
            disabled={!Number.isInteger(sum) || sum < 1 || sum > most}
            onClick={() => say(`${verb} ${sum}`)}
          >
            {verb}
          </button>
        ))}
        {sides.map(([verb, most]) => (
          <button key={verb} type="button" disabled={most === 0} onClick={() => say(`${verb} all`)}>
            {verb} all
          </button>
        ))}
      </div>
      {list('In the bank', 'withdraw', stored)}
      {list('In your pack', 'deposit', carried)}
    </>
  );
}
