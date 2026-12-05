import { useEffect, useMemo, useRef } from 'react';
import type { DialogueLine } from '../data/scenarios';
import type { PlayStage } from '../types';

interface DialogueFeedProps {
  lines: DialogueLine[];
  allScenarioLines: DialogueLine[];
  stage: PlayStage;
  onStartConversation: () => void;
}

const SPEAKER_PALETTE = [
  { name: 'text-[#1D4ED8]', body: 'text-[#1E3A8A]' },
  { name: 'text-[#B45309]', body: 'text-[#78350F]' },
  { name: 'text-[#0F766E]', body: 'text-[#134E4A]' },
  { name: 'text-[#7E22CE]', body: 'text-[#581C87]' },
];

export function DialogueFeed({
  lines,
  allScenarioLines,
  stage,
  onStartConversation,
}: DialogueFeedProps) {
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const speakerStyleMap = useMemo(() => {
    const map = new Map<string, { name: string; body: string }>();
    let idx = 0;
    for (const line of allScenarioLines) {
      if (line.speaker === 'You') continue;
      if (!map.has(line.speaker)) {
        map.set(line.speaker, SPEAKER_PALETTE[idx % SPEAKER_PALETTE.length]);
        idx++;
      }
    }
    return map;
  }, [allScenarioLines]);

  useEffect(() => {
    if (stage === 'READY') return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [lines.length, stage]);

  if (stage === 'READY') {
    return (
      <div className="flex-1 min-h-0 flex flex-col justify-center items-start py-8">
        <p className="text-sm text-muted mb-5">
          Read the situation above, then start the conversation when you are
          ready.
        </p>
        <button
          type="button"
          onClick={onStartConversation}
          className="btn-primary px-8 py-3.5 text-sm"
        >
          Start Conversation
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 overflow-y-auto py-5 pr-2">
      {lines.length === 0 ? (
        <div className="h-full flex items-center">
          <p className="text-sm text-muted">Conversation starting...</p>
        </div>
      ) : (
        <div className="space-y-5">
          {lines.map((line) => {
            const isYou = line.speaker === 'You';
            const style = speakerStyleMap.get(line.speaker) ?? {
              name: 'text-ink',
              body: 'text-ink',
            };

            return (
              <div key={line.id} className="animate-fadein max-w-xl">
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.1em] mb-1 ${
                    isYou ? 'text-muted' : style.name
                  }`}
                >
                  {line.speaker}
                </p>
                <p
                  className={`text-base leading-relaxed ${
                    isYou ? 'text-ink' : style.body
                  }`}
                >
                  {line.text}
                </p>
              </div>
            );
          })}
          <div ref={scrollEndRef} />
        </div>
      )}
    </div>
  );
}
