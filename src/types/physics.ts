export type ChapterId =
  | 'magnetism'
  | 'periodic_motion'
  | 'ideal_gas'
  | 'matter_properties'
  | 'physical_optics'
  | 'semiconductor';

export type PriorityTier = 'high' | 'medium' | 'low';

export interface ChapterMeta {
  id: ChapterId;
  nameBn: string;
  nameEn: string;
  paperInfo: string;
  jnuHighlight: string;
  typeCount: number;
  shortDesc: string;
}

export interface SubFormula {
  id: string;
  label: string;
  latex: string;
  note?: string;
}

export interface SolvedStep {
  label: string;
  content: string;
}

export interface SolvedExample {
  source: string;
  problem: string;
  steps: SolvedStep[];
  answer: string;
}

export interface PhysicsTypeItem {
  id: number;
  chapterId: ChapterId;
  title: string;
  tier: PriorityTier;
  examTags: string[];
  formulas: SubFormula[];
  whenAndUnits: string[];
  basicDerivation: string;
  solvedExamples: SolvedExample[];
  jnuTrap: string;
  writtenTip?: string;
}

export interface QuizExplanation {
  formulaUsed: string;
  whyThisValue: string;
  steps: string[];
}

export interface GeneratedQuestion {
  signature: string;
  typeId: number;
  formulaIndex: number;
  formulaLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: QuizExplanation;
}

export interface TypeMastery {
  correct: number;
  total: number;
}

export type MasteryMap = Record<number, TypeMastery>;
