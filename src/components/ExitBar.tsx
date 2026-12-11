interface ExitBarProps {
  exits: { label: string; to: string }[];
  onGo: (label: string) => void;
}

function separator(index: number, total: number): string {
  if (index === 0) return '';
  if (index === total - 1) return total === 2 ? ' and ' : ', and ';
  return ', ';
}

export function ExitBar({ exits, onGo }: ExitBarProps) {
  return (
    <div className="exits" aria-label="Exits">
      <span className="exits__label">Exits:</span>
      {exits.length === 0 ? (
        <span className="exits__none">none</span>
      ) : (
        exits.map((exit, index) => (
          <span key={exit.label} className="exits__item">
            <span className="exits__sep" aria-hidden="true">
              {separator(index, exits.length)}
            </span>
            <button
              type="button"
              className="exits__exit"
              onClick={() => onGo(exit.label)}
              aria-label={`Go to ${exit.label}`}
            >
              {exit.label}
            </button>
          </span>
        ))
      )}
    </div>
  );
}
