import type { Scenario } from '../data/scenarios';

export function getLineTimestamps(scenario: Scenario): number[] {
  let elapsed = 0;
  return scenario.dialogue.map((line) => {
    elapsed += line.delayMs;
    return elapsed;
  });
}
