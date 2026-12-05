import { TRANSCRIPT_TTL_MS } from '../../config';
import { useCountdown } from '../../hooks/useCountdown';

interface TranscriptScreenProps {
  scenarioId: string;
  rawText: string;
  active: boolean;
  onSave: () => void;
  onLetExpire: () => void;
}

export function TranscriptScreen({
  scenarioId,
  rawText,
  active,
  onSave,
  onLetExpire,
}: TranscriptScreenProps) {
  const { remainingMs, fraction } = useCountdown(
    TRANSCRIPT_TTL_MS,
    active,
    onLetExpire,
    scenarioId,
  );
  const secondsLeft = Math.ceil(remainingMs / 1000);
  const lines = rawText.split('\n').filter(Boolean);

  return (
    <div className="w-full h-full flex flex-col px-4 py-3.5 text-[#F5F5F3] select-none">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 shrink-0">
        <span className="text-[11px] uppercase tracking-[0.12em] text-[#8E8E8A]">
          Transcript
        </span>
        <span className="text-[11px] tnum text-[#8E8E8A]">{secondsLeft}s</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 mb-2.5">
        {lines.map((line, idx) => (
          <p key={idx} className="text-[12px] leading-snug text-[#EAEAE6]">
            {line}
          </p>
        ))}
      </div>

      <div className="w-full h-[2px] bg-white/15 overflow-hidden mb-2.5 shrink-0">
        <div
          className="h-full bg-[#F5F5F3]"
          style={{ width: `${Math.max(0, Math.min(100, fraction * 100))}%` }}
        />
      </div>

      <div className="shrink-0 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={onSave}
          className="py-1.5 bg-[#F5F5F3] hover:bg-white text-[#141413] text-[11px] font-medium transition-colors cursor-pointer"
        >
          Store
        </button>
        <button
          type="button"
          onClick={onLetExpire}
          className="py-1.5 border border-white/25 hover:border-white/60 text-[#F5F5F3] text-[11px] font-medium transition-colors cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
