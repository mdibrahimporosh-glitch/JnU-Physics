import type { MasteryMap } from '../types/physics';

export const MASTERY_KEY = 'jnu_physics_part2_v1';
const SOUND_KEY = 'jnu_physics_part2_v1_sound';
const THEME_KEY = 'jnu_physics_part2_v1_theme';

export function loadMastery(): MasteryMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MASTERY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: MasteryMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      const id = Number(k);
      if (
        Number.isInteger(id) &&
        v &&
        typeof v === 'object' &&
        typeof (v as { correct?: unknown }).correct === 'number' &&
        typeof (v as { total?: unknown }).total === 'number'
      ) {
        clean[id] = {
          correct: Math.max(0, (v as { correct: number }).correct),
          total: Math.max(0, (v as { total: number }).total),
        };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveMastery(map: MasteryMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MASTERY_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota errors
  }
}

export function loadSoundPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    if (raw === '0' || raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function saveSoundPref(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

export function loadThemePref(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveThemePref(theme: 'light' | 'dark'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}
