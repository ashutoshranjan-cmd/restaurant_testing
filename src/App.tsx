import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  LayoutGrid,
  BarChart3,
  Languages,
  Moon,
  Sun,
  HelpCircle,
  RotateCcw,
  ExternalLink,
  PlayCircle,
} from 'lucide-react';
import { startGuidedTour, TOUR_STORAGE_KEY } from './lib/tour';
import { INITIAL_TEST_CASES } from './data/testCases';
import {
  ActivityLog,
  Language,
  PlatformFilter,
  QuickPreset,
  TestCase,
  ViewMode,
} from './types';
import { getTestPlatform } from './lib/platform';
import { t } from './i18n';
import {
  fetchCloudActivity,
  fetchOrSeedCloudTestCases,
  isSupabaseConfigured,
  logCloudActivity,
  mapRowToTestCase,
  supabase,
  upsertCloudTestCase,
} from './lib/supabase';
import { ProgressDashboard } from './components/ProgressDashboard';
import { FilterBar } from './components/FilterBar';
import { TestCaseCard } from './components/TestCaseCard';
import { BossReportView } from './components/BossReportView';
import { UndoPasswordModal } from './components/UndoPasswordModal';
import { FestiveBanner } from './components/FestiveBanner';

const STORAGE_KEY = 'buyybox_qa_test_cases_v1';
const LANG_KEY = 'buyybox_qa_lang';
const DARK_KEY = 'buyybox_qa_dark_v2';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(DARK_KEY);
    return saved === null ? true : saved === 'true';
  });

  const [testCases, setTestCases] = useState<TestCase[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TestCase[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const savedMap = new Map(parsed.map((item) => [item.id, item]));
          return INITIAL_TEST_CASES.map((base) => savedMap.get(base.id) ?? base);
        }
      }
    } catch {
      // ignore parse errors
    }
    return INITIAL_TEST_CASES;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [selectedSection, setSelectedSection] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedRecheck, setSelectedRecheck] = useState('all');
  const [selectedTester, setSelectedTester] = useState('all');
  const [quickPreset, setQuickPreset] = useState<QuickPreset>('all');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all');

  const [showGuide, setShowGuide] = useState(true);

  const [xpToast, setXpToast] = useState<{
    id: number;
    testId: string;
    prevCase: TestCase;
    text: string;
    tone: 'emerald' | 'rose' | 'amber';
  } | null>(null);
  const [pendingUndoAction, setPendingUndoAction] = useState<(() => void) | null>(null);
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(DARK_KEY, String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(testCases));
  }, [testCases]);

  // Auto-start guided tour on first visit
  useEffect(() => {
    if (localStorage.getItem(TOUR_STORAGE_KEY) !== 'true') {
      const timer = setTimeout(() => {
        startGuidedTour(lang);
      }, 650);
      return () => clearTimeout(timer);
    }
  }, []);

  // Load from Supabase & subscribe to Realtime if configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let mounted = true;
    (async () => {
      const cloudData = await fetchOrSeedCloudTestCases();
      if (mounted && cloudData && cloudData.length > 0) {
        setTestCases(cloudData);
      }
      const logs = await fetchCloudActivity();
      if (mounted) {
        setActivityLogs(logs);
      }
    })();

    const channel = supabase
      .channel('buyybox-qa-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'qa_test_cases' },
        (payload) => {
          if (!payload.new) return;
          const updated = mapRowToTestCase(payload.new as never);
          setTestCases((prev) =>
            prev.map((tc) => (tc.id === updated.id ? updated : tc))
          );
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'qa_activity_logs' },
        (payload) => {
          const row = payload.new as {
            id: number;
            test_id: string;
            tester_name: string;
            old_status?: string;
            new_status: string;
            note?: string;
            created_at: string;
          };
          setActivityLogs((prev) => [
            {
              id: row.id,
              testId: row.test_id,
              testerName: row.tester_name,
              oldStatus: row.old_status,
              newStatus: row.new_status,
              note: row.note,
              createdAt: row.created_at,
            },
            ...prev.slice(0, 29),
          ]);
        }
      )
      .subscribe();

    return () => {
      mounted = false;
      supabase?.removeChannel(channel);
    };
  }, []);

  const todayStr = () => new Date().toISOString().slice(0, 10);

  const fireCelebration = (big = false) => {
    confetti({
      particleCount: big ? 110 : 35,
      spread: big ? 80 : 55,
      origin: { y: 0.7 },
      colors: ['#10b981', '#1F4D3A', '#34d399', '#fbbf24'],
    });
  };

  const handleUpdateTestCase = (
    id: string,
    patch: Partial<TestCase>,
    triggerConfetti = false
  ) => {
    const existing = testCases.find((c) => c.id === id);
    if (!existing) return;

    // Keep newly-started (draft) cards unlocked until Save / Submit is clicked
    if (existing.status === 'Not Tested Yet' && patch.status && patch.status !== 'Not Tested Yet') {
      setUnlockedIds((prev) => ({ ...prev, [id]: true }));
    }

    const autoMeta: Partial<TestCase> = {
      testDate: todayStr(),
    };

    if (patch.status && patch.status !== existing.status) {
      setXpToast({
        id: Date.now(),
        testId: id,
        prevCase: existing,
        text: `${id} → ${patch.status}`,
        tone:
          patch.status === 'Working'
            ? 'emerald'
            : patch.status === 'Not Working'
            ? 'rose'
            : 'amber',
      });
      setTimeout(() => setXpToast(null), 3500);

      const localLog: ActivityLog = {
        id: Date.now(),
        testId: id,
        testerName: patch.testedBy || existing.testedBy || 'Tester',
        oldStatus: existing.status,
        newStatus: patch.status,
        createdAt: new Date().toISOString(),
      };
      setActivityLogs((prev) => [localLog, ...prev.slice(0, 29)]);
      logCloudActivity({
        testId: id,
        testerName: localLog.testerName,
        oldStatus: existing.status,
        newStatus: patch.status,
      });
    }

    const updatedCase: TestCase = {
      ...existing,
      ...autoMeta,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    const nextList = testCases.map((tc) => (tc.id === id ? updatedCase : tc));
    setTestCases(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore storage quota errors
    }
    upsertCloudTestCase(updatedCase);

    if (triggerConfetti) {
      const secCases = nextList.filter((c) => c.section === updatedCase.section);
      const secAllWorking = secCases.every((c) => c.status === 'Working');
      fireCelebration(secAllWorking);
    }
  };

  // Filtering
  const filteredCases = useMemo(() => {
    return testCases.filter((tc) => {
      if (selectedSection !== 'all' && tc.section !== selectedSection) return false;
      if (selectedStatus !== 'all' && tc.status !== selectedStatus) return false;
      if (selectedPriority !== 'all' && tc.priority !== selectedPriority) return false;
      if (selectedRecheck !== 'all' && tc.recheckStatus !== selectedRecheck) return false;
      if (selectedTester !== 'all' && tc.testedBy !== selectedTester) return false;

      if (platformFilter !== 'all') {
        if (getTestPlatform(tc) !== platformFilter) return false;
      }

      if (quickPreset === 'critical_untested') {
        if (
          !(
            (tc.priority === 'Critical' || tc.priority === 'High') &&
            tc.status === 'Not Tested Yet'
          )
        ) {
          return false;
        }
      } else if (quickPreset === 'bugs') {
        if (tc.status !== 'Not Working' && tc.status !== 'Partially Working') {
          return false;
        }
      } else if (quickPreset === 'needs_recheck') {
        if (
          tc.recheckStatus !== 'Pending Recheck' &&
          tc.recheckStatus !== 'Fixed - Needs Retest'
        ) {
          return false;
        }
      }

      return true;
    });
  }, [
    testCases,
    selectedSection,
    selectedStatus,
    selectedPriority,
    selectedRecheck,
    selectedTester,
    quickPreset,
    platformFilter,
  ]);

  // Exports
  const handleExportCsv = () => {
    const headers = [
      'Test ID',
      'Section / Area',
      'Feature to Test',
      'Step-by-Step Instructions',
      'Expected Result',
      'Status',
      'What Happened / Reason',
      'Priority',
      'Checked By',
      'Date',
      'Check Again',
      'Extra Note',
    ];
    const escape = (v: string) => `"${(v ?? '').replace(/"/g, '""')}"`;
    const rows = testCases.map((c) =>
      [
        c.id,
        c.section,
        c.feature,
        c.steps,
        c.expectedResult,
        c.status,
        c.reason,
        c.priority,
        c.testedBy,
        c.testDate,
        c.recheckStatus,
        c.notes,
      ]
        .map(escape)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `buyybox-testing-report-${todayStr()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(testCases, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `buyybox-testing-report-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetDemo = () => {
    if (
      window.confirm(
        lang === 'hi'
          ? 'क्या आप वाकई सभी लोकल टेस्ट परिणाम रीसेट करना चाहते हैं?'
          : 'Reset all local test results back to Not Checked?'
      )
    ) {
      setTestCases(INITIAL_TEST_CASES);
      setActivityLogs([]);
    }
  };

  const clearAllFilters = () => {
    setSelectedSection('all');
    setSelectedStatus('all');
    setSelectedPriority('all');
    setSelectedRecheck('all');
    setSelectedTester('all');
    setQuickPreset('all');
    setPlatformFilter('all');
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-300 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#FAF9F6] text-slate-900'
      }`}
    >
      {/* Animated Ambient Background Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`animate-float-slow absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl ${
            darkMode ? 'bg-emerald-600/15' : 'bg-emerald-400/15'
          }`}
        />
        <div
          className={`animate-float-slow-reverse absolute top-1/3 -right-24 h-96 w-96 rounded-full blur-3xl ${
            darkMode ? 'bg-indigo-600/15' : 'bg-teal-400/15'
          }`}
        />
      </div>

      {/* Top Navbar */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
          darkMode
            ? 'bg-slate-950/80 border-slate-800/80'
            : 'bg-[#FAF9F6]/85 border-emerald-900/10'
        }`}
      >
        <div className="w-full px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="flex items-center justify-center rounded-xl bg-white/95 px-2.5 py-1 shadow-sm border border-slate-200/80"
            >
              <img
                src="/buyybox-logo.png"
                alt="BuyyBox"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </motion.div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight">
                  {t(lang, 'appTitle')}
                </h1>
                <a
                  id="tour-header-link"
                  href="http://129.121.169.30:8080"
                  target="_blank"
                  rel="noreferrer"
                  className="hidden md:inline-flex items-center gap-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-[11px] font-bold hover:bg-emerald-500/25 border border-emerald-500/25"
                >
                  129.121.169.30:8080
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
              <p className="text-[11px] opacity-65">{t(lang, 'appSubtitle')}</p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Play Tour Button */}
            <button
              id="tour-replay-btn"
              type="button"
              onClick={() => startGuidedTour(lang)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                darkMode
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <PlayCircle className="h-3.5 w-3.5" />
              <span>{lang === 'hi' ? 'गाइड चलाएँ' : 'Play Tour'}</span>
            </button>

            {/* Language Toggle EN / हिं */}
            <button
              id="tour-lang-toggle"
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                darkMode
                  ? 'bg-slate-900 border-slate-700 hover:bg-slate-800'
                  : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Languages className="h-3.5 w-3.5 text-emerald-500" />
              <span className={lang === 'en' ? 'text-emerald-500' : 'opacity-50'}>EN</span>
              <span className="opacity-30">/</span>
              <span className={lang === 'hi' ? 'text-emerald-500' : 'opacity-50'}>हिं</span>
            </button>

            {/* Guide Toggle */}
            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              className={`rounded-xl border p-1.5 cursor-pointer ${
                showGuide
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                  : darkMode
                  ? 'bg-slate-900 border-slate-700 hover:bg-slate-800'
                  : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
              title={t(lang, 'howToUseTitle')}
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className={`rounded-xl border p-1.5 cursor-pointer ${
                darkMode
                  ? 'bg-slate-900 border-slate-700 hover:bg-slate-800'
                  : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
              title={darkMode ? t(lang, 'lightMode') : t(lang, 'darkMode')}
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 w-full px-3 sm:px-6 py-5 space-y-5">
        {/* Christmas & New Year Animated Banner */}
        <FestiveBanner lang={lang} darkMode={darkMode} />

        {/* Instructions Banner (Shown by default!) */}
        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div
                className={`rounded-2xl border p-4 text-xs sm:text-sm whitespace-pre-line flex flex-wrap items-start justify-between gap-4 ${
                  darkMode
                    ? 'bg-emerald-950/35 border-emerald-500/30 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="font-extrabold text-emerald-500">
                    {t(lang, 'howToUseTitle')}
                  </div>
                  {lang === 'hi' ? (
                    <ol className="list-decimal list-inside space-y-1">
                      <li>
                        टेस्ट वेबसाइट खोलने के लिए इस लिंक पर क्लिक करें:{' '}
                        <a
                          href="http://129.121.169.30:8080"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono font-bold underline text-emerald-600 dark:text-emerald-300 hover:opacity-80"
                        >
                          129.121.169.30:8080
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <div className="mt-1 ml-5">
                          यूज़र मैनुअल / गाइड लिंक:{' '}
                          <a
                            href="https://buyybox-user-mannual.vercel.app/?manual=restaurant"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono font-bold underline text-emerald-600 dark:text-emerald-300 hover:opacity-80"
                          >
                            https://buyybox-user-mannual.vercel.app/?manual=restaurant
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </li>
                      <li>हर कार्ड में &quot;क्या करना है&quot; स्टेप्स पढ़ें और वेबसाइट पर चेक करें।</li>
                      <li>नतीजा चुनें (सही चल रहा है, काम नहीं कर रहा, आधा सही, या टेस्ट नहीं हो सकता) और कार्ड के अंदर &quot;चेक करने वाला&quot; में अपना नाम चुनें।</li>
                      <li>अगर कोई गड़बड़ दिखे, तो कारण लिखें और चाहें तो फ़ोटो (स्क्रीनशॉट) भी अपलोड करें।</li>
                    </ol>
                  ) : (
                    <ol className="list-decimal list-inside space-y-1">
                      <li>
                        Click here to open the BuyyBox testing site:{' '}
                        <a
                          href="http://129.121.169.30:8080"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono font-bold underline text-emerald-600 dark:text-emerald-300 hover:opacity-80"
                        >
                          129.121.169.30:8080
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <div className="mt-1 ml-5">
                          User Manual Link:{' '}
                          <a
                            href="https://buyybox-user-mannual.vercel.app/?manual=restaurant"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono font-bold underline text-emerald-600 dark:text-emerald-300 hover:opacity-80"
                          >
                            https://buyybox-user-mannual.vercel.app/?manual=restaurant
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </li>
                      <li>Follow the &quot;What To Do (Steps)&quot; inside each test card on the website.</li>
                      <li>Click Working, Not Working, Half Working, or Cannot Test, and select your name in &quot;Checked By&quot; inside the card.</li>
                      <li>If something is not working, write what went wrong and upload a screenshot image if needed.</li>
                    </ol>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {!isSupabaseConfigured && (
                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="inline-flex items-center gap-1 rounded-lg border border-current/20 px-2.5 py-1 text-xs font-semibold hover:bg-current/10 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {t(lang, 'resetDemo')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowGuide(false)}
                    className="rounded-lg border border-current/20 px-2.5 py-1 text-xs font-semibold hover:bg-current/10 cursor-pointer"
                  >
                    {lang === 'hi' ? 'छिपाएँ' : 'Hide'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Boss Progress Dashboard */}
        <div id="tour-progress-bar">
          <ProgressDashboard
            testCases={testCases}
            lang={lang}
            darkMode={darkMode}
            selectedSection={selectedSection}
            onSelectSection={setSelectedSection}
          />
        </div>

        {/* View Mode Switcher Tabs (All Tests & Boss Summary) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            id="tour-view-tabs"
            className={`inline-flex rounded-2xl p-1 border ${
              darkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-white border-emerald-900/10 shadow-xs'
            }`}
          >
            {(
              [
                {
                  id: 'cards',
                  label: t(lang, 'viewCards'),
                  icon: <LayoutGrid className="h-4 w-4" />,
                },
                {
                  id: 'boss',
                  label: t(lang, 'viewBoss'),
                  icon: <BarChart3 className="h-4 w-4" />,
                },
              ] as { id: ViewMode; label: string; icon: React.ReactNode }[]
            ).map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeViewTab"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-emerald-600"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.icon}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Bar */}
        {viewMode === 'cards' && (
          <div id="tour-filters">
            <FilterBar
            lang={lang}
            darkMode={darkMode}
            selectedSection={selectedSection}
            onSectionChange={setSelectedSection}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            selectedPriority={selectedPriority}
            onPriorityChange={setSelectedPriority}
            selectedTester={selectedTester}
            onTesterChange={setSelectedTester}
            quickPreset={quickPreset}
            onQuickPresetChange={setQuickPreset}
            platformFilter={platformFilter}
            onPlatformFilterChange={setPlatformFilter}
            filteredCount={filteredCases.length}
            totalCount={testCases.length}
            onExportCsv={handleExportCsv}
            onExportJson={handleExportJson}
            onClearAllFilters={clearAllFilters}
          />
          </div>
        )}

        {/* Active View Content */}
        {viewMode === 'cards' && (
          <div>
            {filteredCases.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-current/20 p-12 text-center">
                <p className="text-base font-bold">{t(lang, 'emptyStateTitle')}</p>
                <p className="text-xs opacity-70 mt-1">{t(lang, 'emptyStateDesc')}</p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-4 rounded-xl bg-emerald-600 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  {t(lang, 'clearFilters')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-3.5 items-start">
                <AnimatePresence mode="popLayout">
                  {filteredCases.map((tc, idx) => (
                    <div key={tc.id} id={idx === 0 ? 'tour-first-card' : undefined}>
                      <TestCaseCard
                        testCase={tc}
                        sequenceNumber={idx + 1}
                        lang={lang}
                        darkMode={darkMode}
                        isUnlocked={Boolean(unlockedIds[tc.id])}
                        onRequestUnlock={(id, afterUnlock) => {
                          setPendingUndoAction(() => () => {
                            setUnlockedIds((prev) => ({ ...prev, [id]: true }));
                            afterUnlock?.();
                          });
                        }}
                        onLockCard={(id) => {
                          setUnlockedIds((prev) => {
                            const next = { ...prev };
                            delete next[id];
                            return next;
                          });
                        }}
                        onUpdate={handleUpdateTestCase}
                        onRequestReset={(id) => {
                          setPendingUndoAction(() => () => {
                            setUnlockedIds((prev) => {
                              const next = { ...prev };
                              delete next[id];
                              return next;
                            });
                            handleUpdateTestCase(id, {
                              status: 'Not Tested Yet',
                              testedBy: '',
                              reason: '',
                              notes: '',
                              screenshot: '',
                              recheckStatus: 'Not Applicable',
                            });
                          });
                        }}
                      />
                    </div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}

        {viewMode === 'boss' && (
          <BossReportView
            testCases={testCases}
            activityLogs={activityLogs}
            lang={lang}
            darkMode={darkMode}
          />
        )}
      </main>

      {/* Floating Status Toast with Undo */}
      <AnimatePresence>
        {xpToast && (
          <motion.div
            key={xpToast.id}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border px-4 py-2.5 text-xs font-extrabold shadow-xl backdrop-blur-xl ${
              xpToast.tone === 'emerald'
                ? 'bg-emerald-600/95 border-emerald-400/40 text-white'
                : xpToast.tone === 'rose'
                ? 'bg-rose-600/95 border-rose-400/40 text-white'
                : 'bg-amber-500/95 border-amber-300/40 text-white'
            }`}
          >
            <span>{xpToast.text}</span>
            <button
              type="button"
              onClick={() => {
                const prev = xpToast.prevCase;
                setXpToast(null);
                setPendingUndoAction(() => () => {
                  handleUpdateTestCase(prev.id, {
                    status: prev.status,
                    testedBy: prev.testedBy,
                    testDate: prev.testDate,
                    reason: prev.reason,
                    notes: prev.notes,
                    screenshot: prev.screenshot,
                    recheckStatus: prev.recheckStatus,
                  });
                });
              }}
              className="rounded-lg bg-white/20 hover:bg-white/30 px-2 py-0.5 text-[11px] font-bold underline cursor-pointer"
            >
              {lang === 'hi' ? 'वापस करें (Undo)' : 'Undo'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <UndoPasswordModal
        open={pendingUndoAction !== null}
        lang={lang}
        darkMode={darkMode}
        onConfirm={() => {
          pendingUndoAction?.();
          setPendingUndoAction(null);
        }}
        onCancel={() => setPendingUndoAction(null)}
      />
    </div>
  );
}

export default App;
