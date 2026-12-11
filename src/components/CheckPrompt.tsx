import type { CheckPreview } from '../engine/rules';
import { SKILL_LABELS } from '../models/character';

interface CheckPromptProps {
  preview: CheckPreview;
  command: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Shown before a tap commits the player to something uncertain: what is being
 * attempted, the chance it works, and why it might not.
 */
export function CheckPrompt({ preview, command, onConfirm, onCancel }: CheckPromptProps) {
  return (
    <div className="check-prompt" role="dialog" aria-label="Chance of success">
      <p className="check-prompt__head">
        {preview.label}: {preview.difficulty}, {Math.round(preview.chance)}% chance ({SKILL_LABELS[preview.skill]})
      </p>
      {preview.noise !== undefined && (
        <p className="check-prompt__reason">It is loud: {preview.noise}% that something comes to see.</p>
      )}
      {preview.reason && <p className="check-prompt__reason">{preview.reason}</p>}
      <div className="check-prompt__actions">
        <button type="button" className="check-prompt__go" onClick={onConfirm}>
          Try it
        </button>
        <button type="button" className="check-prompt__cancel" onClick={onCancel}>
          Not now
        </button>
        <span className="check-prompt__command" aria-hidden="true">
          {command}
        </span>
      </div>
    </div>
  );
}
