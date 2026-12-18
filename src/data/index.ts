import { CH1_MAGNETISM } from './ch1_magnetism';
import { CH2_PERIODIC_MOTION } from './ch2_periodic_motion';
import { CH3_IDEAL_GAS } from './ch3_ideal_gas';
import { CH4_MATTER_PROPERTIES } from './ch4_matter_properties';
import { CH5_PHYSICAL_OPTICS } from './ch5_physical_optics';
import { CH6_SEMICONDUCTOR } from './ch6_semiconductor';
import type { ChapterId, PhysicsTypeItem } from '../types/physics';

export { CHAPTERS, TIER_LABELS, toBnDigits } from './chapters';

export const ALL_TYPES: PhysicsTypeItem[] = [
  ...CH1_MAGNETISM,
  ...CH2_PERIODIC_MOTION,
  ...CH3_IDEAL_GAS,
  ...CH4_MATTER_PROPERTIES,
  ...CH5_PHYSICAL_OPTICS,
  ...CH6_SEMICONDUCTOR,
];

export const TYPES_BY_CHAPTER: Record<ChapterId, PhysicsTypeItem[]> = {
  magnetism: CH1_MAGNETISM,
  periodic_motion: CH2_PERIODIC_MOTION,
  ideal_gas: CH3_IDEAL_GAS,
  matter_properties: CH4_MATTER_PROPERTIES,
  physical_optics: CH5_PHYSICAL_OPTICS,
  semiconductor: CH6_SEMICONDUCTOR,
};

export function getTypeById(id: number): PhysicsTypeItem | undefined {
  return ALL_TYPES.find((t) => t.id === id);
}
