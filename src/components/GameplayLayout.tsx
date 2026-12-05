import type { DialogueLine, Scenario } from '../data/scenarios';
import type { PlayStage } from '../types';
import { WatchMockup } from './watch/WatchMockup';
import { SceneBanner } from './SceneBanner';
import { DialogueFeed } from './DialogueFeed';
import { DecisionPrompt } from './DecisionPrompt';

interface GameplayLayoutProps {
  scenario: Scenario;
  stage: PlayStage;
  visibleLines: DialogueLine[];
  waveActive: boolean;
  onStartConversation: () => void;
  onSkipToDecision: () => void;
  onCapture: () => void;
  onPass: () => void;
  onSave: () => void;
  onLetExpire: () => void;
  dimmed: boolean;
}

export function GameplayLayout({
  scenario,
  stage,
  visibleLines,
  waveActive,
  onStartConversation,
  onSkipToDecision,
  onCapture,
  onPass,
  onSave,
  onLetExpire,
  dimmed,
}: GameplayLayoutProps) {
  const isDeciding = stage === 'DECIDING';
  const isStreaming = stage === 'STREAMING';
  const isReviewing = stage === 'TRANSCRIPT_REVIEW';

  const watchHint =
    stage === 'DECIDING'
      ? 'Double-press the side crown or use the buttons to decide.'
      : stage === 'TRANSCRIPT_REVIEW'
        ? 'Review the transcript on your watch.'
        : '';

  return (
    <div
      className={`flex-1 grid grid-cols-1 lg:grid-cols-[380px_1fr] lg:h-[calc(100vh-64px)] max-w-6xl w-full mx-auto transition-opacity duration-200 ${
        dimmed ? 'opacity-25 pointer-events-none select-none' : 'opacity-100'
      }`}
    >
      <aside className="flex flex-col items-center justify-center p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-line">
        <WatchMockup
          scenarioId={scenario.id}
          stage={stage}
          waveActive={waveActive}
          rawTranscript={scenario.watchTranscript.rawText}
          onCapture={onCapture}
          onSave={onSave}
          onLetExpire={onLetExpire}
        />

        <p className="mt-5 min-h-[2rem] text-xs text-muted text-center max-w-[240px] leading-relaxed">
          {watchHint}
        </p>
      </aside>

      <section className="flex flex-col p-6 sm:p-10 min-h-[440px] lg:min-h-0 lg:h-full">
        <SceneBanner scenario={scenario} />

        <DialogueFeed
          lines={visibleLines}
          allScenarioLines={scenario.dialogue}
          stage={stage}
          onStartConversation={onStartConversation}
        />

        {isStreaming && (
          <div className="pt-4 border-t border-line flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={onSkipToDecision}
              className="text-xs uppercase tracking-[0.12em] text-muted hover:text-ink transition-colors cursor-pointer"
            >
              Skip to End
            </button>
            <button
              type="button"
              onClick={onPass}
              className="btn-secondary py-2 px-4 text-xs"
            >
              Do Not Record (Skip)
            </button>
          </div>
        )}

        {isDeciding && (
          <DecisionPrompt
            scenarioId={scenario.id}
            active={isDeciding}
            onCapture={onCapture}
            onPass={onPass}
          />
        )}

        {isReviewing && (
          <div className="animate-fadein pt-5 border-t border-line flex flex-wrap items-center gap-3 shrink-0">
            <button type="button" onClick={onSave} className="btn-primary">
              Store Transcript
            </button>
            <button
              type="button"
              onClick={onLetExpire}
              className="btn-secondary"
            >
              Delete (Skip Timer)
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
