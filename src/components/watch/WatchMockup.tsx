import { useCallback, useEffect, useRef, useState } from 'react';
import { useDoublePress } from '../../hooks/useDoublePress';
import type { PlayStage } from '../../types';
import { AmbientScreen } from './AmbientScreen';
import { ProcessingScreen } from './ProcessingScreen';
import { TranscriptScreen } from './TranscriptScreen';

interface WatchMockupProps {
  scenarioId: string;
  stage: PlayStage;
  waveActive: boolean;
  rawTranscript: string;
  onCapture: () => void;
  onSave: () => void;
  onLetExpire: () => void;
}

export function WatchMockup({
  scenarioId,
  stage,
  waveActive,
  rawTranscript,
  onCapture,
  onSave,
  onLetExpire,
}: WatchMockupProps) {
  const [singlePressHint, setSinglePressHint] = useState(false);
  const hintTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setSinglePressHint(false);
  }, [stage, scenarioId]);

  const showSingleHint = useCallback(() => {
    if (stage !== 'DECIDING') return;
    setSinglePressHint(true);
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
    }
    hintTimerRef.current = window.setTimeout(() => {
      setSinglePressHint(false);
      hintTimerRef.current = null;
    }, 1200);
  }, [stage]);

  const handleCrownDouble = useCallback(() => {
    if (stage === 'DECIDING') {
      onCapture();
    }
  }, [stage, onCapture]);

  const handleCrownPress = useDoublePress(handleCrownDouble, showSingleHint);
  const isDeciding = stage === 'DECIDING';
  const isReady = stage === 'READY';

  return (
    <div className="relative flex flex-col items-center scale-[0.9] sm:scale-100 origin-center">
      <div
        className="w-[136px] h-7 rounded-t-xl bg-[#E5E3DC] border-x border-t border-line"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="relative w-[256px] h-[308px] rounded-[54px] p-[8px] bg-[#232321] shadow-sm">
          <div className="w-full h-full rounded-[46px] bg-oled overflow-hidden border border-white/10">
            {stage === 'PROCESSING' ? (
              <ProcessingScreen />
            ) : stage === 'TRANSCRIPT_REVIEW' ? (
              <TranscriptScreen
                scenarioId={scenarioId}
                rawText={rawTranscript}
                active={stage === 'TRANSCRIPT_REVIEW'}
                onSave={onSave}
                onLetExpire={onLetExpire}
              />
            ) : (
              <AmbientScreen
                isReady={isReady}
                isDeciding={isDeciding}
                waveActive={waveActive}
                singlePressHint={singlePressHint}
              />
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCrownPress}
          aria-label="Digital Crown, double-press to record"
          title="Double-press Digital Crown"
          className={`absolute -right-[13px] top-[72px] w-[14px] h-[46px] rounded-r-[5px] transition-colors active:-translate-x-[1px] cursor-pointer ${
            isDeciding
              ? 'bg-[#141413] ring-2 ring-[#141413]/30'
              : 'bg-[#4A4945]'
          }`}
        />

        <div
          aria-hidden="true"
          className="absolute -right-[5px] top-[148px] w-[5px] h-[56px] rounded-r-[3px] bg-[#4A4945]"
        />
      </div>

      <div
        className="w-[136px] h-7 rounded-b-xl bg-[#E5E3DC] border-x border-b border-line"
        aria-hidden="true"
      />
    </div>
  );
}
