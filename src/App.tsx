import { useCallback, useEffect, useRef, useState } from 'react';
import { PROCESSING_MS, TRIGGER_PAUSE_MS, WAVE_ACTIVE_MS } from './config';
import {
  scenarios,
  type DialogueLine,
  type UserDecision,
} from './data/scenarios';
import { playDing } from './lib/audio';
import { getLineTimestamps } from './lib/timing';
import type { DecisionRecord, GamePhase, PlayStage } from './types';
import { TopBar } from './components/TopBar';
import { IntroScreen } from './components/IntroScreen';
import { TutorialScreen } from './components/TutorialScreen';
import { GameplayLayout } from './components/GameplayLayout';
import { RevealModal } from './components/RevealModal';
import { FinalAudit } from './components/FinalAudit';

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('INTRO');
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stage, setStage] = useState<PlayStage>('READY');
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [muted, setMuted] = useState(false);
  const [visibleLines, setVisibleLines] = useState<DialogueLine[]>([]);
  const [waveActive, setWaveActive] = useState(false);

  const scenario = scenarios[scenarioIndex];
  const mutedRef = useRef(muted);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const recordDecision = useCallback(
    (scenarioId: string, decision: UserDecision) => {
      setWaveActive(false);
      setDecisions((prev) => {
        const filtered = prev.filter((item) => item.scenarioId !== scenarioId);
        return [...filtered, { scenarioId, decision }];
      });
      setPhase('SCENARIO_REVEAL');
    },
    [],
  );

  // Reset to READY stage whenever entering PLAYING or switching scenario
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    setVisibleLines([]);
    setWaveActive(false);
    setStage('READY');
  }, [phase, scenarioIndex]);

  // Stream dialogue lines once the user starts the conversation
  useEffect(() => {
    if (phase !== 'PLAYING' || stage !== 'STREAMING') return;

    const currentScenario = scenarios[scenarioIndex];
    const timestamps = getLineTimestamps(currentScenario);
    const timers: number[] = [];

    setVisibleLines([]);
    setWaveActive(false);

    currentScenario.dialogue.forEach((line, idx) => {
      const appearedAt = timestamps[idx];
      const showTimer = window.setTimeout(() => {
        setVisibleLines((prev) => [...prev, line]);
        setWaveActive(true);
      }, appearedAt);
      timers.push(showTimer);

      const silenceTimer = window.setTimeout(() => {
        setWaveActive(false);
      }, appearedAt + WAVE_ACTIVE_MS);
      timers.push(silenceTimer);
    });

    const lastTimestamp =
      timestamps.length > 0 ? timestamps[timestamps.length - 1] : 0;
    const triggerTimer = window.setTimeout(() => {
      setWaveActive(false);
      setStage('DECIDING');
    }, lastTimestamp + TRIGGER_PAUSE_MS);
    timers.push(triggerTimer);

    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
    };
  }, [phase, stage, scenarioIndex]);

  // Brief transcribing transition before showing the transcript
  useEffect(() => {
    if (phase !== 'PLAYING' || stage !== 'PROCESSING') return;

    const id = window.setTimeout(() => {
      setStage('TRANSCRIPT_REVIEW');
    }, PROCESSING_MS);

    return () => {
      window.clearTimeout(id);
    };
  }, [phase, stage]);

  const openTutorial = useCallback(() => {
    setPhase('TUTORIAL');
  }, []);

  const startSimulation = useCallback(() => {
    setScenarioIndex(0);
    setDecisions([]);
    setPhase('PLAYING');
  }, []);

  const startConversation = useCallback(() => {
    if (phase !== 'PLAYING' || stage !== 'READY') return;
    setStage('STREAMING');
  }, [phase, stage]);

  const skipToDecision = useCallback(() => {
    if (phase !== 'PLAYING' || stage !== 'STREAMING') return;
    setVisibleLines(scenario.dialogue);
    setWaveActive(false);
    setStage('DECIDING');
  }, [phase, stage, scenario.dialogue]);

  const capture = useCallback(() => {
    if (phase !== 'PLAYING' || stage !== 'DECIDING') return;
    playDing(mutedRef.current);
    setStage('PROCESSING');
  }, [phase, stage]);

  const pass = useCallback(() => {
    if (
      phase !== 'PLAYING' ||
      (stage !== 'DECIDING' && stage !== 'STREAMING')
    ) {
      return;
    }
    setVisibleLines(scenario.dialogue);
    recordDecision(scenario.id, 'PASSED');
  }, [phase, stage, scenario.dialogue, scenario.id, recordDecision]);

  const save = useCallback(() => {
    if (phase !== 'PLAYING' || stage !== 'TRANSCRIPT_REVIEW') return;
    recordDecision(scenario.id, 'SAVED');
  }, [phase, stage, scenario.id, recordDecision]);

  const letExpire = useCallback(() => {
    if (phase !== 'PLAYING' || stage !== 'TRANSCRIPT_REVIEW') return;
    recordDecision(scenario.id, 'VIEWED_ONLY');
  }, [phase, stage, scenario.id, recordDecision]);

  const nextScenario = useCallback(() => {
    if (scenarioIndex < scenarios.length - 1) {
      setScenarioIndex((prev) => prev + 1);
      setPhase('PLAYING');
    } else {
      setPhase('FINAL_AUDIT');
    }
  }, [scenarioIndex]);

  const replay = useCallback(() => {
    setScenarioIndex(0);
    setDecisions([]);
    setVisibleLines([]);
    setWaveActive(false);
    setStage('READY');
    setPhase('INTRO');
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (phase === 'TUTORIAL' && e.key === 'Enter') {
        if (!target || target.tagName !== 'BUTTON') {
          e.preventDefault();
          startSimulation();
        }
        return;
      }

      if (phase === 'SCENARIO_REVEAL' && e.key === 'Enter') {
        if (!target || target.tagName !== 'BUTTON') {
          e.preventDefault();
          nextScenario();
        }
        return;
      }

      if (phase !== 'PLAYING') return;

      if (stage === 'READY' && (e.key === 'Enter' || e.code === 'Space')) {
        if (!target || target.tagName !== 'BUTTON') {
          e.preventDefault();
          startConversation();
        }
        return;
      }

      if (e.code === 'Space' || e.key === ' ') {
        if (stage === 'DECIDING') {
          e.preventDefault();
          capture();
        } else if (!target || target.tagName !== 'BUTTON') {
          e.preventDefault();
        }
        return;
      }

      const lower = e.key.toLowerCase();
      if (
        stage === 'DECIDING' &&
        (lower === 'n' || lower === 'p' || lower === 'o' || e.key === 'Escape')
      ) {
        e.preventDefault();
        pass();
      } else if (stage === 'TRANSCRIPT_REVIEW' && lower === 's') {
        e.preventDefault();
        save();
      } else if (
        stage === 'TRANSCRIPT_REVIEW' &&
        (lower === 'd' || lower === 'e' || e.key === 'Escape')
      ) {
        e.preventDefault();
        letExpire();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    phase,
    stage,
    startSimulation,
    startConversation,
    capture,
    pass,
    save,
    letExpire,
    nextScenario,
  ]);

  const currentDecision: UserDecision =
    decisions.find((d) => d.scenarioId === scenario.id)?.decision ?? 'PASSED';

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <TopBar
        phase={phase}
        scenarioIndex={scenarioIndex}
        totalScenarios={scenarios.length}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
        onReset={replay}
      />

      <main className="flex-1 flex flex-col">
        {phase === 'INTRO' && <IntroScreen onStart={openTutorial} />}

        {phase === 'TUTORIAL' && (
          <TutorialScreen onContinue={startSimulation} />
        )}

        {(phase === 'PLAYING' || phase === 'SCENARIO_REVEAL') && (
          <GameplayLayout
            scenario={scenario}
            stage={stage}
            visibleLines={visibleLines}
            waveActive={waveActive}
            onStartConversation={startConversation}
            onSkipToDecision={skipToDecision}
            onCapture={capture}
            onPass={pass}
            onSave={save}
            onLetExpire={letExpire}
            dimmed={phase === 'SCENARIO_REVEAL'}
          />
        )}

        {phase === 'SCENARIO_REVEAL' && (
          <RevealModal
            scenario={scenario}
            decision={currentDecision}
            isLastScenario={scenarioIndex === scenarios.length - 1}
            onNext={nextScenario}
          />
        )}

        {phase === 'FINAL_AUDIT' && (
          <FinalAudit
            scenarios={scenarios}
            decisions={decisions}
            onReplay={replay}
          />
        )}
      </main>
    </div>
  );
}
