import type { GeneratedQuestion } from '../types/physics';
import { GEN_CH1_MAGNETISM } from './generators/gen_ch1_magnetism';
import { GEN_CH2_PERIODIC_MOTION } from './generators/gen_ch2_periodic_motion';
import { GEN_CH3_IDEAL_GAS } from './generators/gen_ch3_ideal_gas';
import { GEN_CH4_MATTER } from './generators/gen_ch4_matter';
import { GEN_CH5_OPTICS } from './generators/gen_ch5_optics';
import { GEN_CH6_SEMICONDUCTOR } from './generators/gen_ch6_semiconductor';
import { uniqueOpts, type Rng, type SubFormulaGenerator } from './quizCore';

export const ALL_GENERATORS: Record<number, SubFormulaGenerator[]> = {
  ...GEN_CH1_MAGNETISM,
  ...GEN_CH2_PERIODIC_MOTION,
  ...GEN_CH3_IDEAL_GAS,
  ...GEN_CH4_MATTER,
  ...GEN_CH5_OPTICS,
  ...GEN_CH6_SEMICONDUCTOR,
};

export const MAX_RECENT_Q = 6;

export interface QuizSessionTracker {
  rrCursor: Map<number, number>;
  recentQ: Map<number, string[]>;
}

export function createSessionTracker(): QuizSessionTracker {
  return {
    rrCursor: new Map<number, number>(),
    recentQ: new Map<number, string[]>(),
  };
}

export function generateNextQuestion(
  typeId: number,
  tracker: QuizSessionTracker,
  rng: Rng = Math.random
): GeneratedQuestion {
  const generators = ALL_GENERATORS[typeId];
  if (!generators || generators.length === 0) {
    throw new Error(`No generators registered for physics type #${typeId}`);
  }

  const cursor = tracker.rrCursor.get(typeId) ?? 0;
  const formulaIndex = cursor % generators.length;
  tracker.rrCursor.set(typeId, cursor + 1);

  const subGen = generators[formulaIndex];
  const recent = tracker.recentQ.get(typeId) ?? [];

  let chosen = subGen.generate(rng);
  for (let attempt = 0; attempt < 24; attempt++) {
    if (!recent.includes(chosen.signature)) {
      break;
    }
    chosen = subGen.generate(rng);
  }

  const updatedRecent = [...recent, chosen.signature].slice(-MAX_RECENT_Q);
  tracker.recentQ.set(typeId, updatedRecent);

  const { options, correctIndex } = uniqueOpts(
    chosen.correct,
    chosen.distractors,
    rng
  );

  return {
    signature: chosen.signature,
    typeId,
    formulaIndex,
    formulaLabel: subGen.formulaLabel,
    prompt: chosen.prompt,
    options,
    correctIndex,
    explanation: chosen.explanation,
  };
}

export { uniqueOpts } from './quizCore';
