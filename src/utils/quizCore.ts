import type { QuizExplanation } from '../types/physics';

export type Rng = () => number;

export interface RawGeneratedItem {
  signature: string;
  prompt: string;
  correct: string;
  distractors: string[];
  explanation: QuizExplanation;
}

export interface SubFormulaGenerator {
  formulaLabel: string;
  generate: (rng: Rng) => RawGeneratedItem;
}

export function pick<T>(arr: readonly T[], rng: Rng): T {
  const idx = Math.floor(rng() * arr.length);
  return arr[Math.min(Math.max(idx, 0), arr.length - 1)];
}

export function shuffle<T>(arr: T[], rng: Rng): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeOpt(opt: string): string {
  return opt.replace(/\s+/g, ' ').trim();
}

export function uniqueOpts(
  correct: string,
  candidates: readonly string[],
  rng: Rng = Math.random
): { options: string[]; correctIndex: number } {
  const cleanCorrect = correct.trim();
  const seen = new Set<string>([normalizeOpt(cleanCorrect)]);
  const chosen: string[] = [cleanCorrect];

  for (const cand of candidates) {
    const trimmed = cand.trim();
    const key = normalizeOpt(trimmed);
    if (trimmed && !seen.has(key)) {
      seen.add(key);
      chosen.push(trimmed);
      if (chosen.length === 4) break;
    }
  }

  // Fallback distinct options if a candidate list ever ran short
  let fallbackIdx = 1;
  while (chosen.length < 4) {
    const fallback = `কোনোটিই নয় (${fallbackIdx})`;
    const key = normalizeOpt(fallback);
    if (!seen.has(key)) {
      seen.add(key);
      chosen.push(fallback);
    }
    fallbackIdx++;
  }

  const shuffled = shuffle(chosen, rng);
  const correctIndex = shuffled.findIndex(
    (opt) => normalizeOpt(opt) === normalizeOpt(cleanCorrect)
  );

  return {
    options: shuffled,
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
  };
}

export function fmtNum(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return Number(n.toFixed(2)).toString();
}
