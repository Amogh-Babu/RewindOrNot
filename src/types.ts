import type { UserDecision } from './data/scenarios';

export type GamePhase =
  | 'INTRO'
  | 'TUTORIAL'
  | 'PLAYING'
  | 'SCENARIO_REVEAL'
  | 'FINAL_AUDIT';

export type PlayStage =
  | 'READY'
  | 'STREAMING'
  | 'DECIDING'
  | 'PROCESSING'
  | 'TRANSCRIPT_REVIEW';

export interface DecisionRecord {
  scenarioId: string;
  decision: UserDecision;
}
