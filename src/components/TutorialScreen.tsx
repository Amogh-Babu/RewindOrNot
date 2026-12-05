import { ArrowRight, Eye, MicOff, Save, Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';

interface TutorialScreenProps {
  onContinue: () => void;
}

interface OptionCard {
  index: string;
  title: string;
  description: string;
  steps: string[];
  icon: ReactNode;
}

const OPTIONS: OptionCard[] = [
  {
    index: '01',
    title: 'Record and Store',
    description: 'Save a permanent text copy to your phone.',
    steps: ['Record', 'Store'],
    icon: <Save className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />,
  },
  {
    index: '02',
    title: 'Record, Review, Then Delete',
    description: 'Read on your watch for up to 30 seconds, then erase it.',
    steps: ['Record', 'Delete'],
    icon: (
      <div className="flex items-center gap-2" aria-hidden="true">
        <Eye className="w-6 h-6 stroke-[1.5]" />
        <ArrowRight className="w-3.5 h-3.5 text-muted" />
        <Trash2 className="w-6 h-6 stroke-[1.5]" />
      </div>
    ),
  },
  {
    index: '03',
    title: 'Do Not Record',
    description: 'Leave the conversation in memory alone.',
    steps: ['Do Not Record'],
    icon: <MicOff className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />,
  },
];

export function TutorialScreen({ onContinue }: TutorialScreenProps) {
  return (
    <section className="flex-1 flex flex-col justify-center px-6 sm:px-10 py-10 sm:py-16 max-w-6xl w-full mx-auto animate-fadein">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-3">
          Quick Tutorial
        </p>

        <h1 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] text-ink mb-3">
          Three ways to handle each moment
        </h1>

        <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
          When a conversation ends, you have 15 seconds to choose one of three
          options:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {OPTIONS.map((opt) => (
          <div
            key={opt.index}
            className="border border-line bg-canvas p-6 sm:p-7 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs tnum text-muted">{opt.index}</span>
              </div>

              <div className="h-28 bg-surface border border-line flex items-center justify-center text-ink mb-6">
                {opt.icon}
              </div>

              <h2 className="text-lg font-medium tracking-[-0.01em] text-ink mb-2">
                {opt.title}
              </h2>

              <p className="text-sm text-muted leading-relaxed">
                {opt.description}
              </p>
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap items-center gap-2">
              {opt.steps.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-2">
                  {i > 0 && (
                    <ArrowRight
                      className="w-3 h-3 text-muted"
                      aria-hidden="true"
                    />
                  )}
                  <span className="px-2.5 py-1 bg-surface border border-line text-[11px] uppercase tracking-[0.1em] text-ink font-medium">
                    {step}
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <p className="text-xs text-muted">
          You can also double-press the watch crown or press Space to record,
          and skip any timer at any point.
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center justify-center gap-3 bg-ink text-canvas border border-ink px-10 py-4 text-base font-medium tracking-[0.03em] hover:bg-[#2c2c29] hover:border-[#2c2c29] transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          <span>Begin Scenario 01</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
