import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  X,
  XCircle,
} from 'lucide-react';
import { toBnDigits } from '../data/chapters';
import type { GeneratedQuestion, PhysicsTypeItem } from '../types/physics';
import { soundEngine } from '../utils/sound';
import {
  formatTimerBengali,
  getTimerResultMessage,
  QUIZ_TIME_LIMIT,
} from '../utils/timerHelpers';
import { MathText } from './MathText';

interface PracticeModalProps {
  item: PhysicsTypeItem;
  question: GeneratedQuestion;
  totalSubFormulas: number;
  sessionScore: { correct: number; total: number };
  onAnswer: (isCorrect: boolean) => void;
  onNextQuestion: () => void;
  onClose: () => void;
}

const OPTION_LETTERS = ['ক', 'খ', 'গ', 'ঘ'];

export const PracticeModal: React.FC<PracticeModalProps> = ({
  item,
  question,
  totalSubFormulas,
  sessionScore,
  onAnswer,
  onNextQuestion,
  onClose,
}) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(QUIZ_TIME_LIMIT);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [elapsedAtAnswer, setElapsedAtAnswer] = useState<number>(0);
  const overtimeAlertedRef = useRef<boolean>(false);

  // Reset state whenever a new question arrives
  useEffect(() => {
    setSecondsLeft(QUIZ_TIME_LIMIT);
    setSelectedIndex(null);
    setElapsedAtAnswer(0);
    overtimeAlertedRef.current = false;
  }, [question.signature, question.formulaIndex]);

  // Countdown + negative overtime tick (NEVER auto-reveals or locks at 0!)
  useEffect(() => {
    if (selectedIndex !== null) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (next === -1 && !overtimeAlertedRef.current) {
          overtimeAlertedRef.current = true;
          soundEngine.playOvertimeAlert();
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [selectedIndex]);

  // Keyboard support: Escape to close, 1-4 to pick, Enter for next
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (selectedIndex === null) {
        if (e.key >= '1' && e.key <= '4') {
          const idx = Number(e.key) - 1;
          if (idx < question.options.length) {
            handleSelect(idx);
          }
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        soundEngine.playClick();
        onNextQuestion();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, question, secondsLeft]);

  const handleSelect = (idx: number) => {
    if (selectedIndex !== null) return;
    const elapsed = Math.max(1, QUIZ_TIME_LIMIT - secondsLeft);
    setElapsedAtAnswer(elapsed);
    setSelectedIndex(idx);
    const isCorrect = idx === question.correctIndex;
    if (isCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
    onAnswer(isCorrect);
  };

  const isAnswered = selectedIndex !== null;
  const isCorrect = isAnswered && selectedIndex === question.correctIndex;
  const isOvertime = secondsLeft < 0;
  const isWarning = secondsLeft <= 10 && secondsLeft >= 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-testid="practice-modal"
        className="w-full max-w-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-indigo-700 dark:text-indigo-400 font-mono-num">
                টাইপ #{toBnDigits(item.id)}
              </span>
              <span aria-hidden="true">·</span>
              <span data-testid="modal-formula-label" className="font-medium text-slate-700 dark:text-slate-300">
                <MathText text={question.formulaLabel} />
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">
                রাউন্ড-রবিন {toBnDigits(question.formulaIndex + 1)}/{toBnDigits(totalSubFormulas)}
              </span>
            </div>
            <h2
              id="practice-modal-title"
              className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug"
            >
              <MathText text={item.title} />
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* 45s Countdown & Negative Overtime Timer (strictly single-line nowrap!) */}
            <div
              data-testid="quiz-timer"
              aria-live="off"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-bold font-mono-num whitespace-nowrap shrink-0 transition-colors ${
                isOvertime
                  ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                  : isWarning
                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
              }`}
            >
              {isOvertime ? (
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{formatTimerBengali(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="প্র্যাকটিস বন্ধ করুন"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Overtime gentle banner (never locks options!) */}
          {isOvertime && !isAnswered && (
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-rose-700 dark:text-rose-300 bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/70 rounded-xl px-3.5 py-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                ৪৫ সেকেন্ড পেরিয়ে গেছে — তবুও সমাধান শেষ করে অপশনে ক্লিক করো, উত্তর লক করা হয়নি!
              </span>
            </div>
          )}

          {/* Question Stem */}
          <div
            data-testid="quiz-question-prompt"
            className="text-base sm:text-[17px] font-semibold text-slate-900 dark:text-slate-50 leading-relaxed"
          >
            <MathText text={question.prompt} />
          </div>

          {/* 4 Unique MCQ Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="উত্তরের অপশনসমূহ">
            {question.options.map((opt, idx) => {
              const isThisSelected = selectedIndex === idx;
              const isThisCorrect = idx === question.correctIndex;

              let optClass =
                'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-700/90 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30';

              if (isAnswered) {
                if (isThisCorrect) {
                  optClass =
                    'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                } else if (isThisSelected && !isThisCorrect) {
                  optClass =
                    'bg-rose-50 dark:bg-rose-950/50 border-rose-500 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                } else {
                  optClass =
                    'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={`${question.signature}-opt-${idx}`}
                  type="button"
                  data-testid={`quiz-option-${idx}`}
                  data-correct={isThisCorrect ? 'true' : 'false'}
                  disabled={isAnswered}
                  onClick={() => handleSelect(idx)}
                  className={`flex items-center justify-between gap-3 w-full min-h-[54px] px-4 py-3 rounded-xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${optClass}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 ${
                        isAnswered && isThisCorrect
                          ? 'bg-emerald-600 text-white'
                          : isAnswered && isThisSelected && !isThisCorrect
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium leading-snug break-words">
                      <MathText text={opt} />
                    </span>
                  </div>

                  {isAnswered && isThisCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  )}
                  {isAnswered && isThisSelected && !isThisCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Self-Sufficient Result & Step-by-Step Explanation */}
          {isAnswered && (
            <div
              data-testid="quiz-explanation"
              className="space-y-4 pt-2"
            >
              {/* Result Banner */}
              <div
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold ${
                  isCorrect
                    ? 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/45 border-rose-200 dark:border-rose-800/80 text-rose-900 dark:text-rose-200'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{getTimerResultMessage(isCorrect, elapsedAtAnswer)}</span>
              </div>

              {/* 3-Part Self-Sufficient Explanation Card */}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100">ব্যবহৃত সূত্র: </span>
                  <MathText text={question.explanation.formulaUsed} />
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100">কেন এই মানটি বসলো: </span>
                  <MathText text={question.explanation.whyThisValue} />
                </div>
                <div className="space-y-1.5 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    ক্যালকুলেটর ছাড়া ধাপে ধাপে হিসাব:
                  </div>
                  <ol className="space-y-1.5">
                    {question.explanation.steps.map((st, i) => (
                      <li key={i}>
                        <MathText text={st} />
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-mono-num">
            এই সেশনে সঠিক: <strong className="text-slate-900 dark:text-slate-100">{toBnDigits(sessionScore.correct)}/{toBnDigits(sessionScore.total)}</strong>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              বন্ধ করো
            </button>
            <button
              type="button"
              data-testid="next-question-btn"
              onClick={() => {
                soundEngine.playClick();
                onNextQuestion();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{isAnswered ? 'পরবর্তী প্রশ্ন' : 'প্রশ্ন পাল্টাও'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
