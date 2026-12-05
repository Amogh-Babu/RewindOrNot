import type { Scenario } from '../data/scenarios';

interface SceneBannerProps {
  scenario: Scenario;
}

export function SceneBanner({ scenario }: SceneBannerProps) {
  return (
    <div className="pb-5 border-b border-line shrink-0">
      <p className="text-xs uppercase tracking-[0.14em] text-muted mb-2">
        {scenario.location}
      </p>
      <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-ink mb-2">
        {scenario.title}
      </h2>
      <p className="text-sm text-muted leading-relaxed max-w-2xl">
        {scenario.contextSummary}
      </p>
    </div>
  );
}
