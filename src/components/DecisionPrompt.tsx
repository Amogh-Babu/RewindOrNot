import { DECISION_MS } from '../config';
import { useCountdown } from '../hooks/useCountdown';

interface DecisionPromptProps {
  scenarioId: string;
  active: boolean;
  onCapture: () => void;
  onPass: () => void;
}

export function DecisionPrompt({
  scenarioId,
  active,
  onCapture,
  onPass,
}: DecisionPromptProps) {
  const { remainingMs, fraction } = useCountdown(
    DECISION_MS,
    active,
    onPass,
    scenarioId,
  );
  const secondsLeft = Math.ceil(remainingMs / 1000);

  return (
    <div
      role="region"
      aria-label="Decision window"
      className="animate-fadein pt-5 border-t border-line shrink-0"
    >
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <p className="text-sm font-medium text-ink">
          Record a transcript of this conversation?
        </p>
        <span className="text-xs tnum text-muted shrink-0">
          {secondsLeft}s left
        </span>
      </div>

      <div className="w-full h-[2px] bg-line overflow-hidden mb-4">
        <div
          className="h-full bg-ink"
          style={{ width: `${Math.max(0, Math.min(100, fraction * 100))}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={onCapture} className="btn-primary">
          Record
        </button>

        <button type="button" onClick={onPass} className="btn-secondary">
          Do Not Record (Skip Timer)
        </button>
      </div>
    </div>
  );
}
