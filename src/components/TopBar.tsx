import { Volume2, VolumeX } from 'lucide-react';
import type { GamePhase } from '../types';

interface TopBarProps {
  phase: GamePhase;
  scenarioIndex: number;
  totalScenarios: number;
  muted: boolean;
  onToggleMute: () => void;
  onReset: () => void;
}

export function TopBar({
  phase,
  scenarioIndex,
  totalScenarios,
  muted,
  onToggleMute,
  onReset,
}: TopBarProps) {
  const showProgress = phase === 'PLAYING' || phase === 'SCENARIO_REVEAL';

  return (
    <header className="h-16 shrink-0 bg-canvas border-b border-line px-6 sm:px-10 flex items-center justify-between">
      <button
        type="button"
        onClick={onReset}
        className="text-xs font-medium uppercase tracking-[0.16em] text-ink hover:opacity-70 transition-opacity cursor-pointer"
      >
        Live Rewind
      </button>

      <div className="flex items-center gap-6">
        {showProgress && (
          <span
            className="text-xs uppercase tracking-[0.14em] text-muted tnum"
            aria-label={`Scenario ${scenarioIndex + 1} of ${totalScenarios}`}
          >
            {String(scenarioIndex + 1).padStart(2, '0')} /{' '}
            {String(totalScenarios).padStart(2, '0')}
          </span>
        )}

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sound' : 'Mute sound'}
          aria-pressed={muted}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-muted hover:text-ink transition-colors cursor-pointer"
        >
          {muted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
          <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
        </button>
      </div>
    </header>
  );
}
