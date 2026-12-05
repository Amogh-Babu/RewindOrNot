import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Scenario, UserDecision } from '../data/scenarios';
import { diffWords } from '../lib/diff';

interface RevealModalProps {
  scenario: Scenario;
  decision: UserDecision;
  isLastScenario: boolean;
  onNext: () => void;
}

const DECISION_LABELS: Record<UserDecision, string> = {
  SAVED: 'Recorded and Stored',
  VIEWED_ONLY: 'Reviewed, Then Deleted',
  PASSED: 'Not Recorded',
};

export function RevealModal({
  scenario,
  decision,
  isLastScenario,
  onNext,
}: RevealModalProps) {
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);
  const outcome = scenario.outcomes[decision];
  const errorDiff = scenario.watchTranscript.errorDiff;
  const wordDiff = errorDiff
    ? diffWords(errorDiff.spoken, errorDiff.transcribed)
    : null;

  useEffect(() => {
    nextButtonRef.current?.focus();
  }, [scenario.id]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reveal-modal-title"
      className="fixed inset-0 z-40 bg-ink/45 flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
    >
      <div className="animate-fadein w-full max-w-2xl bg-canvas border border-line p-6 sm:p-10 my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-line mb-6">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">
            {scenario.title}
          </p>
          <span className="text-xs uppercase tracking-[0.14em] text-ink font-medium">
            {DECISION_LABELS[decision]}
          </span>
        </div>

        <h2
          id="reveal-modal-title"
          className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-ink mb-5"
        >
          {outcome.headline}
        </h2>

        <p className="border-l border-ink pl-5 text-base text-ink leading-relaxed mb-8">
          {outcome.description}
        </p>

        {errorDiff && wordDiff && (
          <div className="pt-6 border-t border-line mb-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                  What Was Said
                </p>
                <p className="text-sm text-ink leading-relaxed">
                  {wordDiff.spokenTokens.map((t, i) => (
                    <span key={i}>
                      {i > 0 ? ' ' : ''}
                      {t.type === 'removed' ? (
                        <span className="underline decoration-ink underline-offset-4 font-medium">
                          {t.token}
                        </span>
                      ) : (
                        t.token
                      )}
                    </span>
                  ))}
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
                  {decision === 'PASSED'
                    ? 'What the Watch Would Have Written'
                    : 'What the Watch Wrote'}
                </p>
                <p className="text-sm text-ink leading-relaxed">
                  {wordDiff.transcribedTokens.map((t, i) => (
                    <span key={i}>
                      {i > 0 ? ' ' : ''}
                      {t.type === 'added' ? (
                        <span className="px-1 py-0.5 bg-surface font-medium text-ink">
                          {t.token}
                        </span>
                      ) : (
                        t.token
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <p className="text-xs text-muted leading-relaxed">
              {errorDiff.explanation}
            </p>
          </div>
        )}

        <div className="flex justify-end">
          <button
            ref={nextButtonRef}
            type="button"
            onClick={onNext}
            className="btn-primary"
          >
            <span>{isLastScenario ? 'See Summary' : 'Next'}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
