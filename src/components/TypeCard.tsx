import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  Lightbulb,
  Zap,
} from 'lucide-react';
import { TIER_LABELS, toBnDigits } from '../data/chapters';
import type { PhysicsTypeItem, PriorityTier, TypeMastery } from '../types/physics';
import { MathBlock, MathText } from './MathText';

interface TypeCardProps {
  item: PhysicsTypeItem;
  mastery?: TypeMastery;
  isExpanded: boolean;
  onToggleExpand: (id: number) => void;
  onStartPractice: (item: PhysicsTypeItem) => void;
}

const TIER_TEXT_STYLES: Record<PriorityTier, string> = {
  high: 'text-rose-700 dark:text-rose-400 font-semibold',
  medium: 'text-amber-700 dark:text-amber-400 font-semibold',
  low: 'text-slate-600 dark:text-slate-400 font-medium',
};

export const TypeCard: React.FC<TypeCardProps> = ({
  item,
  mastery,
  isExpanded,
  onToggleExpand,
  onStartPractice,
}) => {
  const drawerId = `type-drawer-${item.id}`;
  const formulaGridCols =
    item.formulas.length === 1
      ? 'grid-cols-1'
      : item.formulas.length === 3
        ? 'grid-cols-1 lg:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2';

  const hasPracticed = mastery && mastery.total > 0;
  const accuracy = hasPracticed ? Math.round((mastery.correct / mastery.total) * 100) : 0;

  return (
    <article
      data-testid={`type-card-${item.id}`}
      className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 transition-colors"
    >
      {/* Top unboxed metadata row + mastery indicator */}
      <div className="flex items-start justify-between gap-3 text-xs sm:text-[13px] mb-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-500 dark:text-slate-400 min-w-0">
          <span className="font-semibold text-indigo-700 dark:text-indigo-400 font-mono-num whitespace-nowrap">
            টাইপ #{toBnDigits(item.id)}
          </span>
          <span aria-hidden="true">·</span>
          <span className={`${TIER_TEXT_STYLES[item.tier]} whitespace-nowrap`}>
            {TIER_LABELS[item.tier]} গুরুত্ব
          </span>
          {item.examTags.length > 0 && (
            <>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="w-full sm:w-auto text-slate-500 dark:text-slate-400">
                {item.examTags.join(' · ')}
              </span>
            </>
          )}
        </div>

        <div
          data-testid={`mastery-${item.id}`}
          className="flex items-center gap-1.5 text-xs font-mono-num shrink-0 pt-0.5"
        >
          {hasPracticed ? (
            <span
              className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                accuracy >= 70
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                ✓ {toBnDigits(mastery.correct)}/{toBnDigits(mastery.total)}
              </span>
            </span>
          ) : (
            <span className="text-slate-400 dark:text-slate-500 whitespace-nowrap">
              ✓ ০/০
            </span>
          )}
        </div>
      </div>

      {/* Primary Type Title */}
      <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug mb-4">
        <MathText text={item.title} />
      </h2>

      {/* Numbered Separate Sub-Formula Mini-Cards Grid */}
      <div className={`grid ${formulaGridCols} gap-3 mb-5`}>
        {item.formulas.map((formula, idx) => (
          <div
            key={formula.id}
            className="flex flex-col justify-between rounded-xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 px-4 py-3.5"
          >
            <div className="flex items-start gap-2.5 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold shrink-0 mt-0.5 font-mono-num">
                {toBnDigits(idx + 1)}
              </span>
              <span className="text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                <MathText text={formula.label} />
              </span>
            </div>

            <div className="my-1 px-1">
              <MathBlock latex={formula.latex} />
            </div>

            {formula.note && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                <MathText text={formula.note} />
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Action Buttons Row */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onStartPractice(item)}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 whitespace-nowrap shrink-0"
          aria-label={`টাইপ ${toBnDigits(item.id)} প্র্যাকটিস (৪৫ সেকেন্ড)`}
        >
          <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>প্র্যাকটিস (৪৫s)</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleExpand(item.id)}
          aria-expanded={isExpanded}
          aria-controls={drawerId}
          className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 whitespace-nowrap shrink-0 ${
            isExpanded
              ? 'bg-violet-600 border-violet-600 text-white hover:bg-violet-700 dark:bg-violet-600 dark:border-violet-500 dark:hover:bg-violet-500'
              : 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-800 dark:bg-violet-950/50 dark:hover:bg-violet-950/80 dark:border-violet-800/80 dark:text-violet-200'
          }`}
        >
          <span>বিস্তারিত কীভাবে করব?</span>
          <ChevronDown
            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* 100% Self-Sufficient Accordion Drawer (4 Mandatory Sections) */}
      {isExpanded && (
        <div
          id={drawerId}
          data-testid={`type-drawer-${item.id}`}
          className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-5"
        >
          {/* Section 1: When to apply + Symbols & Units */}
          <section className="space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Compass className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span>কখন বসাবে + প্রতীক ও একক</span>
            </h3>
            <ul className="space-y-1.5 pl-6 list-disc text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
              {item.whenAndUnits.map((line, i) => (
                <li key={i}>
                  <MathText text={line} />
                </li>
              ))}
            </ul>
          </section>

          {/* Section 2: Basic Derivation / Intuition */}
          <section className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
              <span>মূল বেসিক — সূত্রটি কীভাবে এলো?</span>
            </h3>
            <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
              <MathText text={item.basicDerivation} />
            </p>
          </section>

          {/* Section 3: Step-by-Step Solved Real JnU Examples */}
          <section className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
              <span>ধাপে ধাপে পূর্ণাঙ্গ সমাধান (আসল জবি প্রশ্ন)</span>
            </h3>

            <div className="space-y-3.5">
              {item.solvedExamples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3"
                >
                  <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                    {ex.source}
                  </div>
                  <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    <MathText text={ex.problem} />
                  </p>
                  <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {ex.steps.map((st, sIdx) => (
                      <li key={sIdx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                        <span className="font-semibold text-slate-900 dark:text-slate-200 shrink-0">
                          <MathText text={st.label} />:
                        </span>
                        <span>
                          <MathText text={st.content} />
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    চূড়ান্ত উত্তর: <MathText text={ex.answer} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: JnU Trap (Crimson Callout Box — Clean All-Around Border) */}
          <section
            aria-label="জবি ফাঁদ"
            className="rounded-xl bg-rose-50/90 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/70 p-4 space-y-1.5"
          >
            <h3 className="flex items-center gap-2 text-sm font-bold text-rose-800 dark:text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>জবি ফাঁদ — সতর্ক থাকো</span>
            </h3>
            <p className="text-sm sm:text-[15px] text-rose-950 dark:text-rose-100/90 leading-relaxed">
              <MathText text={item.jnuTrap} />
            </p>
          </section>

          {/* Optional Section 5: JnU Written Exam Tips */}
          {item.writtenTip && (
            <section
              aria-label="জবি লিখিত টিপস"
              className="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-900/70 p-4 space-y-1.5"
            >
              <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-900 dark:text-indigo-300">
                <span aria-hidden="true">✍️</span>
                <span>জবি লিখিত টিপস</span>
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-800 dark:text-indigo-100/90 leading-relaxed">
                <MathText text={item.writtenTip} />
              </p>
            </section>
          )}
        </div>
      )}
    </article>
  );
};
