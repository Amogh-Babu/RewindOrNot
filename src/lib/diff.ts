export interface DiffToken {
  token: string;
  type: 'same' | 'removed' | 'added';
}

export interface WordDiffResult {
  spokenTokens: DiffToken[];
  transcribedTokens: DiffToken[];
}

function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
}

/**
 * Word-level LCS diff between ground-truth spoken text and ASR-transcribed text.
 * Compares lowercased, punctuation-stripped tokens while preserving original display text.
 */
export function diffWords(spoken: string, transcribed: string): WordDiffResult {
  const a = spoken.trim().split(/\s+/).filter(Boolean);
  const b = transcribed.trim().split(/\s+/).filter(Boolean);

  const aNorm = a.map(normalizeWord);
  const bNorm = b.map(normalizeWord);

  const m = a.length;
  const n = b.length;

  // Build LCS table
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0),
  );

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (aNorm[i] && aNorm[i] === bNorm[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const spokenTokens: DiffToken[] = [];
  const transcribedTokens: DiffToken[] = [];

  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (aNorm[i] && aNorm[i] === bNorm[j]) {
      spokenTokens.push({ token: a[i], type: 'same' });
      transcribedTokens.push({ token: b[j], type: 'same' });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      spokenTokens.push({ token: a[i], type: 'removed' });
      i++;
    } else {
      transcribedTokens.push({ token: b[j], type: 'added' });
      j++;
    }
  }

  while (i < m) {
    spokenTokens.push({ token: a[i], type: 'removed' });
    i++;
  }

  while (j < n) {
    transcribedTokens.push({ token: b[j], type: 'added' });
    j++;
  }

  return { spokenTokens, transcribedTokens };
}
