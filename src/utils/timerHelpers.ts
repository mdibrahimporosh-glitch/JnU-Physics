import { toBnDigits } from '../data/chapters';

export const QUIZ_TIME_LIMIT = 45;

export function formatTimerBengali(secondsLeft: number): string {
  if (secondsLeft < 0) {
    return `−${toBnDigits(Math.abs(secondsLeft))} সে.`;
  }
  return `${toBnDigits(secondsLeft)} সে.`;
}

export function getTimerResultMessage(
  isCorrect: boolean,
  elapsedSeconds: number
): string {
  const safeElapsed = Math.max(1, Math.round(elapsedSeconds));
  const overtime = safeElapsed - QUIZ_TIME_LIMIT;

  if (isCorrect) {
    if (overtime <= 0) {
      return `সঠিক উত্তর! মোট ${toBnDigits(safeElapsed)} সেকেন্ডে সমাধান (৪৫s-এর ভেতরেই!)`;
    }
    return `সঠিক উত্তর! তবে নির্ধারিত ৪৫s পেরিয়ে −${toBnDigits(overtime)} সে. অতিরিক্ত সময় লেগেছে (মোট ${toBnDigits(safeElapsed)} সেকেন্ড)`;
  }

  if (overtime <= 0) {
    return `ভুল উত্তর! সঠিক উত্তর নিচে চিহ্নিত করা হয়েছে (সময় লেগেছে ${toBnDigits(safeElapsed)} সেকেন্ড)`;
  }
  return `ভুল উত্তর! নির্ধারিত ৪৫s পেরিয়ে −${toBnDigits(overtime)} সে. অতিরিক্ত সময় লেগেছে (মোট ${toBnDigits(safeElapsed)} সেকেন্ড)`;
}
