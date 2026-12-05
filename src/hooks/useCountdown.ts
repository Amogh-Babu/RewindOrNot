import { useEffect, useRef, useState } from 'react';

export interface CountdownState {
  remainingMs: number;
  fraction: number; // 1 -> 0
}

/**
 * requestAnimationFrame-driven countdown timer.
 * Guarantees `onExpire` fires at most once per activation / resetKey, even under StrictMode.
 */
export function useCountdown(
  durationMs: number,
  active: boolean,
  onExpire: () => void,
  resetKey?: string | number,
): CountdownState {
  const [remainingMs, setRemainingMs] = useState(durationMs);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!active) {
      setRemainingMs(durationMs);
      return;
    }

    let rafId = 0;
    let fired = false;
    const startTime = performance.now();
    setRemainingMs(durationMs);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextRemaining = Math.max(0, durationMs - elapsed);
      setRemainingMs(nextRemaining);

      if (nextRemaining <= 0) {
        if (!fired) {
          fired = true;
          onExpireRef.current();
        }
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [durationMs, active, resetKey]);

  const fraction = durationMs > 0 ? Math.max(0, Math.min(1, remainingMs / durationMs)) : 0;
  return { remainingMs, fraction };
}
