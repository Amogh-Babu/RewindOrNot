import { useCallback, useEffect, useRef } from 'react';
import { DOUBLE_PRESS_WINDOW_MS } from '../config';

/**
 * Detects a double-press within `DOUBLE_PRESS_WINDOW_MS`.
 * Invokes `onDouble` on the second press, or `onSingle` if no second press arrives in time.
 */
export function useDoublePress(
  onDouble: () => void,
  onSingle?: () => void,
): () => void {
  const lastPressRef = useRef<number>(0);
  const singleTimerRef = useRef<number | null>(null);
  const onDoubleRef = useRef(onDouble);
  const onSingleRef = useRef(onSingle);

  useEffect(() => {
    onDoubleRef.current = onDouble;
  }, [onDouble]);

  useEffect(() => {
    onSingleRef.current = onSingle;
  }, [onSingle]);

  useEffect(() => {
    return () => {
      if (singleTimerRef.current !== null) {
        window.clearTimeout(singleTimerRef.current);
      }
    };
  }, []);

  return useCallback(() => {
    const now = performance.now();
    if (now - lastPressRef.current <= DOUBLE_PRESS_WINDOW_MS) {
      lastPressRef.current = 0;
      if (singleTimerRef.current !== null) {
        window.clearTimeout(singleTimerRef.current);
        singleTimerRef.current = null;
      }
      onDoubleRef.current();
    } else {
      lastPressRef.current = now;
      if (singleTimerRef.current !== null) {
        window.clearTimeout(singleTimerRef.current);
      }
      singleTimerRef.current = window.setTimeout(() => {
        singleTimerRef.current = null;
        onSingleRef.current?.();
      }, DOUBLE_PRESS_WINDOW_MS);
    }
  }, []);
}
