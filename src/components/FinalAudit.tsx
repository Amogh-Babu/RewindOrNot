import type { Scenario, UserDecision } from '../data/scenarios';
import type { DecisionRecord } from '../types';

interface FinalAuditProps {
  scenarios: Scenario[];
  decisions: DecisionRecord[];
  onReplay: () => void;
}

const ACTION_LABELS: Record<UserDecision, string> = {
  SAVED: 'Recorded and Stored',
  VIEWED_ONLY: 'Reviewed, Deleted',
  PASSED: 'Not Recorded',
};

export function FinalAudit({
  scenarios,
  decisions,
  onReplay,
}: FinalAuditProps) {
  const decisionMap = new Map<string, UserDecision>(
    decisions.map((d) => [d.scenarioId, d.decision]),
  );

  const rows = scenarios.map((scenario) => {
    const decision: UserDecision = decisionMap.get(scenario.id) ?? 'PASSED';
    return {
      scenario,
      decision,
      headline: scenario.outcomes[decision].headline,
    };
  });

  const savedCount = rows.filter((r) => r.decision === 'SAVED').length;
  const viewedCount = rows.filter((r) => r.decision === 'VIEWED_ONLY').length;
  const passedCount = rows.filter((r) => r.decision === 'PASSED').length;

  return (
    <section className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-10 py-12 sm:py-16">
      <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.03em] text-ink mb-10">
        Summary
      </h1>

      <div className="grid grid-cols-3 border-t border-line py-8 mb-8 gap-6">
        <div>
          <p className="text-3xl sm:text-5xl font-normal tnum text-ink mb-1">
            {savedCount}
          </p>
          <p className="text-xs uppercase tracking-[0.12em] text-muted">
            Recorded and Stored
          </p>
        </div>

        <div>
          <p className="text-3xl sm:text-5xl font-normal tnum text-ink mb-1">
            {viewedCount}
          </p>
          <p className="text-xs uppercase tracking-[0.12em] text-muted">
            Reviewed, Deleted
          </p>
        </div>

        <div>
          <p className="text-3xl sm:text-5xl font-normal tnum text-ink mb-1">
            {passedCount}
          </p>
          <p className="text-xs uppercase tracking-[0.12em] text-muted">
            Not Recorded
          </p>
        </div>
      </div>

      <div className="border-t border-b border-line divide-y divide-line mb-10">
        {rows.map(({ scenario, decision, headline }, index) => (
          <div
            key={scenario.id}
            className="py-5 grid grid-cols-1 md:grid-cols-[260px_180px_1fr] gap-2 md:gap-6 items-baseline"
          >
            <div className="flex items-baseline gap-3">
              <span className="text-xs tnum text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="text-base font-medium text-ink">
                {scenario.title}
              </h2>
            </div>

            <p className="text-xs uppercase tracking-[0.12em] text-ink">
              {ACTION_LABELS[decision]}
            </p>

            <p className="text-sm text-muted leading-relaxed">{headline}</p>
          </div>
        ))}
      </div>

      <div>
        <button
          type="button"
          onClick={onReplay}
          className="btn-primary px-8 py-3.5"
        >
          Start Over
        </button>
      </div>
    </section>
  );
}
