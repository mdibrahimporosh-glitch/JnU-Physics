import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronsDownUp,
  ChevronsUpDown,
  Moon,
  RotateCcw,
  Search,
  Shuffle,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PracticeModal } from './components/PracticeModal';
import { TypeCard } from './components/TypeCard';
import {
  ALL_TYPES,
  CHAPTERS,
  TIER_LABELS,
  toBnDigits,
  TYPES_BY_CHAPTER,
} from './data/index';
import type {
  ChapterId,
  GeneratedQuestion,
  MasteryMap,
  PhysicsTypeItem,
  PriorityTier,
} from './types/physics';
import {
  ALL_GENERATORS,
  createSessionTracker,
  generateNextQuestion,
} from './utils/quizEngine';
import { soundEngine } from './utils/sound';
import {
  loadMastery,
  loadSoundPref,
  loadThemePref,
  saveMastery,
  saveSoundPref,
  saveThemePref,
} from './utils/storage';

type TierFilter = 'all' | PriorityTier;

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('magnetism');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchAllChapters, setSearchAllChapters] = useState<boolean>(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadThemePref());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const pref = loadSoundPref();
    soundEngine.setEnabled(pref);
    return pref;
  });

  const [mastery, setMastery] = useState<MasteryMap>(() => loadMastery());
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Quiz modal state + round-robin/anti-repeat session tracker
  const trackerRef = useRef(createSessionTracker());
  const [activePracticeItem, setActivePracticeItem] = useState<PhysicsTypeItem | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<GeneratedQuestion | null>(null);
  const [modalScore, setModalScore] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePref(theme);
  }, [theme]);

  const toggleTheme = () => {
    soundEngine.playClick();
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      saveSoundPref(next);
      if (next) soundEngine.playClick();
      return next;
    });
  };

  const toggleExpand = useCallback((id: number) => {
    soundEngine.playClick();
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const currentChapterMeta = useMemo(
    () => CHAPTERS.find((ch) => ch.id === activeChapter) ?? CHAPTERS[0],
    [activeChapter]
  );

  // Filter types by chapter (or all chapters when cross-chapter search is enabled), tier, and search query
  const filteredTypes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const pool =
      q.length > 0 && searchAllChapters
        ? ALL_TYPES
        : TYPES_BY_CHAPTER[activeChapter];

    return pool.filter((item) => {
      if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
      if (!q) return true;
      const haystack = [
        `টাইপ #${item.id}`,
        `টাইপ #${toBnDigits(item.id)}`,
        item.title,
        ...item.examTags,
        ...item.formulas.map((f) => `${f.label} ${f.latex} ${f.note ?? ''}`),
        ...item.whenAndUnits,
        item.jnuTrap,
        item.writtenTip ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeChapter, tierFilter, searchQuery, searchAllChapters]);

  // Count cross-chapter matches when current chapter search returns 0
  const crossChapterMatchCount = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || searchAllChapters) return 0;
    return ALL_TYPES.filter((item) => {
      if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
      const haystack = [
        item.title,
        ...item.examTags,
        ...item.formulas.map((f) => `${f.label} ${f.note ?? ''}`),
        ...item.whenAndUnits,
        item.jnuTrap,
        item.writtenTip ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }).length;
  }, [searchQuery, searchAllChapters, tierFilter]);

  // Aggregate mastery stats
  const totalStats = useMemo(() => {
    let correct = 0;
    let total = 0;
    let practicedTypes = 0;
    for (const item of ALL_TYPES) {
      const m = mastery[item.id];
      if (m && m.total > 0) {
        correct += m.correct;
        total += m.total;
        practicedTypes++;
      }
    }
    return { correct, total, practicedTypes };
  }, [mastery]);

  const chapterStats = useMemo(() => {
    const list = TYPES_BY_CHAPTER[activeChapter];
    let correct = 0;
    let total = 0;
    for (const item of list) {
      const m = mastery[item.id];
      if (m) {
        correct += m.correct;
        total += m.total;
      }
    }
    return { correct, total };
  }, [activeChapter, mastery]);

  const allVisibleExpanded =
    filteredTypes.length > 0 && filteredTypes.every((t) => Boolean(expandedIds[t.id]));

  const toggleExpandAllVisible = () => {
    soundEngine.playClick();
    setExpandedIds((prev) => {
      const next = { ...prev };
      const target = !allVisibleExpanded;
      for (const item of filteredTypes) {
        next[item.id] = target;
      }
      return next;
    });
  };

  const handleStartPractice = useCallback((item: PhysicsTypeItem) => {
    soundEngine.playClick();
    const q = generateNextQuestion(item.id, trackerRef.current);
    setActivePracticeItem(item);
    setActiveQuestion(q);
    setModalScore({ correct: 0, total: 0 });
  }, []);

  const handleRandomChapterPractice = () => {
    const pool = filteredTypes.length > 0 ? filteredTypes : TYPES_BY_CHAPTER[activeChapter];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      handleStartPractice(picked);
    }
  };

  const handleAnswer = useCallback(
    (isCorrect: boolean) => {
      if (!activePracticeItem) return;
      const typeId = activePracticeItem.id;
      setModalScore((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1,
      }));
      setMastery((prev) => {
        const current = prev[typeId] ?? { correct: 0, total: 0 };
        const updated: MasteryMap = {
          ...prev,
          [typeId]: {
            correct: current.correct + (isCorrect ? 1 : 0),
            total: current.total + 1,
          },
        };
        saveMastery(updated);
        return updated;
      });
    },
    [activePracticeItem]
  );

  const handleNextQuestion = useCallback(() => {
    if (!activePracticeItem) return;
    const nextQ = generateNextQuestion(activePracticeItem.id, trackerRef.current);
    setActiveQuestion(nextQ);
  }, [activePracticeItem]);

  const handleResetProgress = () => {
    soundEngine.playClick();
    setMastery({});
    saveMastery({});
    setConfirmReset(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Compact 3-Zone Top Header (<= 60px height to respect 15% mobile sticky cap) */}
      <header className="sticky top-0 z-30 h-14 bg-white/92 dark:bg-[#0B1120]/92 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            জবি &lsquo;ক&rsquo; পদার্থবিজ্ঞান — পার্ট ২
          </a>

          {/* Zone 2: Concise Live Mastery Progress Readout */}
          <div className="hidden md:flex items-center gap-2 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 font-mono-num whitespace-nowrap">
            <span>মোট অনুশীলন:</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {toBnDigits(totalStats.correct)}/{toBnDigits(totalStats.total)}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {toBnDigits(totalStats.practicedTypes)}/{toBnDigits(ALL_TYPES.length)} টাইপ
            </span>
          </div>

          {/* Zone 3: Sound & Theme Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'সাউন্ড মিউট করুন' : 'সাউন্ড চালু করুন'}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'সাউন্ড চালু' : 'মিউট'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'হোয়াইট মোডে যান' : 'ডার্ক মোডে যান'}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {theme === 'dark' ? 'হোয়াইট মোড' : 'ডার্ক মোড'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Compact Editorial Hero Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium text-slate-500 dark:text-slate-400">
              চর্চা প্রশ্নব্যাংক এনালাইসিস · পরবর্তী ৬ অধ্যায় · {toBnDigits(ALL_TYPES.length)}টি সেলফ-সাফিশিয়েন্ট মাস্টার টাইপ
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight text-balance">
              পরবর্তী ৬ অধ্যায়ের {toBnDigits(ALL_TYPES.length)}টি সেলফ-সাফিশিয়েন্ট মাস্টার টাইপ
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
              প্রতিটি টাইপে আলাদা শর্টকাট কার্ড, ৪-ধাপের পূর্ণাঙ্গ ব্যাখ্যা, জবি ফাঁদ, লিখিত টিপস এবং ৪৫ সেকেন্ডের নেগেটিভ ওভারটাইম প্র্যাকটিস।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRandomChapterPractice}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>র‍্যান্ডম ৪৫s প্র্যাকটিস</span>
            </button>

            {totalStats.total > 0 && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-rose-700 hover:border-rose-200 dark:hover:text-rose-400 dark:hover:border-rose-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>প্রগ্রেস রিসেট</span>
              </button>
            )}

            {confirmReset && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs">
                <span className="font-semibold text-rose-800 dark:text-rose-200">সব স্কোর মুছবে?</span>
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-700 cursor-pointer"
                >
                  হ্যাঁ
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                >
                  না
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 5 Chapter Tabs Bar */}
        <section aria-label="অধ্যায় নির্বাচন" className="space-y-4">
          <div
            role="tablist"
            aria-label="পদার্থবিজ্ঞান পরবর্তী ৬ অধ্যায়"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {CHAPTERS.map((ch) => {
              const isActive = ch.id === activeChapter && !(searchQuery.trim() && searchAllChapters);
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveChapter(ch.id);
                    setSearchAllChapters(false);
                  }}
                  className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                    isActive
                      ? 'bg-indigo-600 border-indigo-600 text-white dark:bg-indigo-500 dark:border-indigo-500'
                      : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <span>{ch.nameBn}</span>
                  <span
                    className={`font-mono-num text-xs ${
                      isActive
                        ? 'text-indigo-100'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    ({toBnDigits(ch.typeCount)})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tier Filter + Live Search Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Tier Segmented Filter */}
            <div
              role="group"
              aria-label="গুরুত্ব অনুযায়ী ফিল্টার"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 self-start overflow-x-auto max-w-full"
            >
              {(
                [
                  { id: 'all', label: 'সব' },
                  { id: 'high', label: TIER_LABELS.high },
                  { id: 'medium', label: TIER_LABELS.medium },
                  { id: 'low', label: TIER_LABELS.low },
                ] as const
              ).map((t) => {
                const active = tierFilter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      soundEngine.playClick();
                      setTierFilter(t.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative flex-1 md:max-w-sm">
              <label htmlFor="physics-search" className="sr-only">
                টাইপ, সূত্র বা জবি সাল খুঁজুন
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="physics-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="টাইপ, সূত্র বা টপিক খুঁজুন (যেমন: হিস্টেরেসিস, সেকেন্ড দোলক, পয়সন, দ্বি-চির, SiAs)..."
                className="w-full h-10 pl-10 pr-9 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchAllChapters(false);
                  }}
                  aria-label="সার্চ মুছুন"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Active Chapter Context Strip + Expand/Collapse All */}
        <section className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
              {searchQuery.trim() && searchAllChapters ? (
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  সব ৬ অধ্যায়ে সার্চ ফলাফল ({toBnDigits(filteredTypes.length)}টি টাইপ)
                </span>
              ) : (
                <>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {currentChapterMeta.nameBn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentChapterMeta.paperInfo}</span>
                </>
              )}
            </div>
            {!(searchQuery.trim() && searchAllChapters) && (
              <div className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{currentChapterMeta.jnuHighlight}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  অধ্যায় স্কোর: {toBnDigits(chapterStats.correct)}/{toBnDigits(chapterStats.total)}
                </span>
              </div>
            )}
          </div>

          {filteredTypes.length > 0 && (
            <button
              type="button"
              onClick={toggleExpandAllVisible}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:text-violet-900 dark:hover:text-violet-300 cursor-pointer whitespace-nowrap"
            >
              {allVisibleExpanded ? (
                <>
                  <ChevronsDownUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>সব বিস্তারিত বন্ধ করো</span>
                </>
              ) : (
                <>
                  <ChevronsUpDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>সব বিস্তারিত খোলো</span>
                </>
              )}
            </button>
          )}
        </section>

        {/* Master Type Cards List */}
        <section aria-label="মাস্টার টাইপ তালিকা" className="space-y-4">
          {filteredTypes.length > 0 ? (
            filteredTypes.map((item) => (
              <TypeCard
                key={item.id}
                item={item}
                mastery={mastery[item.id]}
                isExpanded={Boolean(expandedIds[item.id])}
                onToggleExpand={toggleExpand}
                onStartPractice={handleStartPractice}
              />
            ))
          ) : (
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                এই ফিল্টারে কোনো টাইপ পাওয়া যায়নি
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {crossChapterMatchCount > 0
                  ? `তবে অন্য অধ্যায় মিলিয়ে "${searchQuery}" দিয়ে ${toBnDigits(crossChapterMatchCount)}টি টাইপ পাওয়া গেছে।`
                  : 'অনুসন্ধান শব্দ বা গুরুত্বের ফিল্টার পরিবর্তন করে আবার চেষ্টা করো।'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                {crossChapterMatchCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setSearchAllChapters(true)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
                  >
                    সব ৬ অধ্যায়ে দেখো ({toBnDigits(crossChapterMatchCount)})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setTierFilter('all');
                    setSearchQuery('');
                    setSearchAllChapters(false);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  ফিল্টার রিসেট করো
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Quiet Academic Footer */}
      <footer className="mt-10 border-t border-slate-200/80 dark:border-slate-800 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>জবি &lsquo;ক&rsquo; পদার্থবিজ্ঞান — পার্ট ২ · পরবর্তী ৬ অধ্যায় · {toBnDigits(ALL_TYPES.length)} মাস্টার টাইপ</span>
          <span>ক্যালকুলেটর ছাড়া ৪৫ সেকেন্ডে সমাধানের সেলফ-সাফিশিয়েন্ট অনুশীলন</span>
        </div>
      </footer>

      {/* Interactive 45s Practice Modal */}
      {activePracticeItem && activeQuestion && (
        <PracticeModal
          item={activePracticeItem}
          question={activeQuestion}
          totalSubFormulas={ALL_GENERATORS[activePracticeItem.id]?.length ?? 1}
          sessionScore={modalScore}
          onAnswer={handleAnswer}
          onNextQuestion={handleNextQuestion}
          onClose={() => {
            setActivePracticeItem(null);
            setActiveQuestion(null);
          }}
        />
      )}
    </div>
  );
}
