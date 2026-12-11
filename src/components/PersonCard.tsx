import { useState } from 'react';
import { hasHeard } from '../engine/talk';
import type { GameObject, GameState, Topic, World } from '../models/types';
import type { GuildPurse } from '../net/protocol';
import { LookCard } from './LookCard';
import { BankForm } from './BankForm';
import { Wares } from './Wares';

interface PersonCardProps {
  world: World;
  state: GameState;
  person: GameObject;
  /** The guild's bank, if they have one and are standing at the teller. */
  guild?: GuildPurse;
  onCommand: (command: string) => void;
  onClose: () => void;
}

/** Someone who belongs to the place: their short look, what they know, and what they sell. */
export function PersonCard({ world, state, person, guild, onCommand, onClose }: PersonCardProps) {
  const [told, setTold] = useState<Topic>();
  const topics = person.topics ?? [];
  return (
    <LookCard
      id={person.id}
      name={person.name}
      look={person.shortLook ?? person.description}
      onLook={() => {
        onClose();
        onCommand(`look ${person.shortName}`);
      }}
      onClose={onClose}
    >
      {(person.greeting || told) && <p role="status">{told?.says ?? person.greeting}</p>}
      {topics.length > 0 && (
        <>
          <h3>Ask about</h3>
          <div className="topics">
            {topics.map((topic) => (
              <button
                key={topic.name}
                type="button"
                className={hasHeard(state, person, topic) ? 'is-heard' : ''}
                aria-pressed={topic === told}
                onClick={() => {
                  onCommand(`ask ${person.shortName} about ${topic.name}`);
                  setTold(topic);
                }}
              >
                {topic.name}
              </button>
            ))}
          </div>
        </>
      )}
      {person.teller && <BankForm world={world} state={state} guild={guild} onCommand={onCommand} />}
      {person.shop && <Wares world={world} state={state} keeper={person} onCommand={onCommand} />}
    </LookCard>
  );
}
