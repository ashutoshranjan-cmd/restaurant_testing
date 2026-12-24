import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Ban,
  Clock,
  ChevronDown,
  ChevronUp,
  Trophy,
  Globe,
  Smartphone,
} from 'lucide-react';
import { Language, TestCase } from '../types';
import { SECTION_LABELS_HI, SECTIONS_LIST, t } from '../i18n';
import { getTestPlatform } from '../lib/platform';

interface ProgressDashboardProps {
  testCases: TestCase[];
  lang: Language;
  darkMode: boolean;
  selectedSection: string;
  onSelectSection: (section: string) => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  testCases,
  lang,
  darkMode,
  selectedSection,
  onSelectSection,
}) => {
  const [showSections, setShowSections] = useState(true);

  const total = testCases.length;
  const working = testCases.filter((c) => c.status === 'Working').length;
  const notWorking = testCases.filter((c) => c.status === 'Not Working').length;
  const partial = testCases.filter((c) => c.status === 'Partially Working').length;
  const blocked = testCases.filter((c) => c.status === 'Blocked').length;
  const notTested = testCases.filter((c) => c.status === 'Not Tested Yet').length;

  const passRateNum = total > 0 ? (working / total) * 100 : 0;
  const passRate = passRateNum.toFixed(1);
  const testedCount = total - notTested;
  const completionRate = total > 0 ? ((testedCount / total) * 100).toFixed(1) : '0.0';

  const workingPct = total > 0 ? (working / total) * 100 : 0;
  const partialPct = total > 0 ? (partial / total) * 100 : 0;
  const notWorkingPct = total > 0 ? (notWorking / total) * 100 : 0;
  const blockedPct = total > 0 ? (blocked / total) * 100 : 0;

  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;

  const webCases = testCases.filter((c) => getTestPlatform(c) === 'web');
  const webTotal = webCases.length;
  const webWorking = webCases.filter((c) => c.status === 'Working').length;
  const webChecked = webCases.filter((c) => c.status !== 'Not Tested Yet').length;
  const webPassNum = webTotal > 0 ? (webWorking / webTotal) * 100 : 0;
  const webOffset = ringCircumference - (webPassNum / 100) * ringCircumference;

  const appCases = testCases.filter((c) => getTestPlatform(c) === 'app');
  const appTotal = appCases.length;
  const appWorking = appCases.filter((c) => c.status === 'Working').length;
  const appChecked = appCases.filter((c) => c.status !== 'Not Tested Yet').length;
  const appPassNum = appTotal > 0 ? (appWorking / appTotal) * 100 : 0;
  const appOffset = ringCircumference - (appPassNum / 100) * ringCircumference;

  const cardBg = darkMode
    ? 'bg-slate-900/75 backdrop-blur-xl border-emerald-500/20 text-slate-100 shadow-lg shadow-black/30'
    : 'bg-white/90 backdrop-blur-xl border-emerald-900/15 text-slate-900 shadow-sm';

  return (
    <motion.section
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className={`rounded-2xl border p-4 sm:p-5 ${cardBg}`}
    >
      {/* Top Row: Title + Animated Ring */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.08 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-[#1F4D3A] text-white shadow-md shadow-emerald-500/20"
          >
            <Trophy className="h-5 w-5" />
          </motion.div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
                {t(lang, 'overallProgress')}
              </h2>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                  darkMode
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                {t(lang, 'bossReadyHint')}
              </span>
            </div>
            <p className="text-xs opacity-65 mt-0.5">
              {t(lang, 'testedRate')}: <span className="font-mono font-bold">{completionRate}%</span> ({testedCount}/{total}) •{' '}
              {t(lang, 'passRate')}: <span className="font-mono font-bold">{passRate}%</span>
            </p>
          </div>
        </div>

        {/* Separate Web & App Circular Progress Rings */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Web Circular Progress */}
          <div className="flex items-center gap-2.5 rounded-2xl border border-sky-500/25 bg-sky-500/5 px-3 py-1.5">
            <div className="relative flex items-center justify-center h-16 w-16 shrink-0">
              <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="6"
                  className={darkMode ? 'stroke-slate-800' : 'stroke-slate-200'}
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  initial={{ strokeDashoffset: ringCircumference }}
                  animate={{ strokeDashoffset: webOffset }}
                  transition={{ type: 'spring', stiffness: 90, damping: 18 }}
                  className="stroke-sky-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-extrabold font-mono leading-none">
                  {webPassNum.toFixed(1)}%
                </span>
                <span className="text-[9px] opacity-65 uppercase">WEB</span>
              </div>
            </div>
            <div className="text-xs leading-tight">
              <div className="font-bold flex items-center gap-1 text-sky-600 dark:text-sky-400">
                <Globe className="h-3.5 w-3.5" />
                {lang === 'hi' ? 'वेब टेस्ट' : 'Web Tests'}
              </div>
              <div className="font-mono text-[11px] opacity-75 mt-0.5">
                {webWorking}/{webTotal} {t(lang, 'working')}
              </div>
              <div className="font-mono text-[10px] opacity-55">
                {webChecked}/{webTotal} {t(lang, 'testedRate')}
              </div>
            </div>
          </div>

          {/* App Circular Progress */}
          <div className="flex items-center gap-2.5 rounded-2xl border border-violet-500/25 bg-violet-500/5 px-3 py-1.5">
            <div className="relative flex items-center justify-center h-16 w-16 shrink-0">
              <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="6"
                  className={darkMode ? 'stroke-slate-800' : 'stroke-slate-200'}
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  initial={{ strokeDashoffset: ringCircumference }}
                  animate={{ strokeDashoffset: appOffset }}
                  transition={{ type: 'spring', stiffness: 90, damping: 18 }}
                  className="stroke-violet-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-extrabold font-mono leading-none">
                  {appPassNum.toFixed(1)}%
                </span>
                <span className="text-[9px] opacity-65 uppercase">APP</span>
              </div>
            </div>
            <div className="text-xs leading-tight">
              <div className="font-bold flex items-center gap-1 text-violet-600 dark:text-violet-400">
                <Smartphone className="h-3.5 w-3.5" />
                {lang === 'hi' ? 'ऐप टेस्ट' : 'App Tests'}
              </div>
              <div className="font-mono text-[11px] opacity-75 mt-0.5">
                {appWorking}/{appTotal} {t(lang, 'working')}
              </div>
              <div className="font-mono text-[10px] opacity-55">
                {appChecked}/{appTotal} {t(lang, 'testedRate')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-segment Animated Progress Bar */}
      <div
        className={`relative h-3.5 w-full overflow-hidden rounded-full ${
          darkMode ? 'bg-slate-800/90' : 'bg-slate-100'
        } mb-4 ring-1 ring-inset ${darkMode ? 'ring-white/5' : 'ring-black/5'}`}
      >
        <div className="flex h-full w-full">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${workingPct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="relative h-full bg-gradient-to-r from-emerald-500 to-teal-400 overflow-hidden"
            title={`${t(lang, 'working')}: ${working}`}
          >
            {workingPct > 0 && (
              <div className="progress-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            )}
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${partialPct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="h-full bg-amber-400"
            title={`${t(lang, 'partial')}: ${partial}`}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${notWorkingPct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="h-full bg-rose-500"
            title={`${t(lang, 'notWorking')}: ${notWorking}`}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${blockedPct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="h-full bg-slate-500"
            title={`Blocked: ${blocked}`}
          />
        </div>
      </div>

      {/* 6 Stat Pills (every status adds up to Total!) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-4">
        <StatBox
          label={t(lang, 'totalCases')}
          value={total}
          darkMode={darkMode}
          tone="neutral"
        />
        <StatBox
          label={t(lang, 'working')}
          value={working}
          darkMode={darkMode}
          tone="emerald"
          icon={<CheckCircle2 className="h-4 w-4 text-emerald-400" />}
        />
        <StatBox
          label={t(lang, 'notWorking')}
          value={notWorking}
          darkMode={darkMode}
          tone="rose"
          icon={<XCircle className="h-4 w-4 text-rose-400" />}
        />
        <StatBox
          label={t(lang, 'partial')}
          value={partial}
          darkMode={darkMode}
          tone="amber"
          icon={<AlertTriangle className="h-4 w-4 text-amber-400" />}
        />
        <StatBox
          label={lang === 'hi' ? 'टेस्ट नहीं हो सकता' : 'Cannot Test'}
          value={blocked}
          darkMode={darkMode}
          tone="slate"
          icon={<Ban className="h-4 w-4 text-slate-400" />}
        />
        <StatBox
          label={lang === 'hi' ? 'चेक नहीं हुआ' : 'Not Checked'}
          value={notTested}
          darkMode={darkMode}
          tone="neutral"
          icon={<Clock className="h-4 w-4 text-slate-400" />}
        />
      </div>

      {/* Section-Wise Progress */}
      <div className="border-t border-current/10 pt-3">
        <button
          type="button"
          onClick={() => setShowSections((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-wider opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <span>{t(lang, 'sectionProgress')}</span>
          <span className="inline-flex items-center gap-1.5">
            {selectedSection !== 'all' && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSection('all');
                }}
                className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] text-white normal-case"
              >
                {t(lang, 'allSections')}
              </span>
            )}
            {showSections ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {showSections && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-3">
                {SECTIONS_LIST.map((sec) => {
                  const secCases = testCases.filter((c) => c.section === sec);
                  const secTotal = secCases.length;
                  const secWorking = secCases.filter((c) => c.status === 'Working').length;
                  const secPartial = secCases.filter((c) => c.status === 'Partially Working').length;
                  const secNotWorking = secCases.filter((c) => c.status === 'Not Working').length;
                  const secBlocked = secCases.filter((c) => c.status === 'Blocked').length;
                  const secChecked = secWorking + secPartial + secNotWorking + secBlocked;
                  const secBugs = secNotWorking + secPartial;
                  const isActive = selectedSection === sec;
                  const label = lang === 'hi' ? SECTION_LABELS_HI[sec] ?? sec : sec;

                  return (
                    <motion.button
                      key={sec}
                      type="button"
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onSelectSection(isActive ? 'all' : sec)}
                      className={`text-left rounded-xl p-2.5 border transition-all cursor-pointer ${
                        isActive
                          ? 'border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500/40 shadow-sm shadow-emerald-500/10'
                          : darkMode
                          ? 'border-slate-800 bg-slate-800/45 hover:border-emerald-500/40 hover:bg-slate-800/80'
                          : 'border-slate-200 bg-slate-50/80 hover:border-emerald-400 hover:bg-emerald-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[11px] font-semibold line-clamp-1" title={label}>
                          {label}
                        </span>
                        <span className="text-[11px] font-mono font-bold shrink-0">
                          {secChecked}/{secTotal}
                        </span>
                      </div>
                      <div
                        className={`h-1.5 w-full rounded-full overflow-hidden flex ${
                          darkMode ? 'bg-slate-700/80' : 'bg-slate-200'
                        }`}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${secTotal ? (secWorking / secTotal) * 100 : 0}%` }}
                          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                          className="h-full bg-emerald-500"
                        />
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${secTotal ? (secPartial / secTotal) * 100 : 0}%` }}
                          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                          className="h-full bg-amber-400"
                        />
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${secTotal ? (secNotWorking / secTotal) * 100 : 0}%` }}
                          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                          className="h-full bg-rose-500"
                        />
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${secTotal ? (secBlocked / secTotal) * 100 : 0}%` }}
                          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                          className="h-full bg-slate-500"
                        />
                      </div>
                      {secBugs > 0 && (
                        <div className="mt-1 text-[10px] font-medium text-rose-400">
                          {secBugs} {lang === 'hi' ? 'समस्या' : 'issue(s)'}
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

interface StatBoxProps {
  label: string;
  value: number;
  darkMode: boolean;
  tone: 'neutral' | 'emerald' | 'rose' | 'amber' | 'slate';
  icon?: React.ReactNode;
  className?: string;
}

const StatBox: React.FC<StatBoxProps> = ({
  label,
  value,
  darkMode,
  tone,
  icon,
  className = '',
}) => {
  const toneClasses: Record<StatBoxProps['tone'], string> = {
    neutral: darkMode
      ? 'bg-slate-800/60 border-slate-700/80'
      : 'bg-slate-50 border-slate-200',
    emerald: darkMode
      ? 'bg-emerald-500/10 border-emerald-500/25'
      : 'bg-emerald-50 border-emerald-200',
    rose: darkMode
      ? 'bg-rose-500/10 border-rose-500/25'
      : 'bg-rose-50 border-rose-200',
    amber: darkMode
      ? 'bg-amber-500/10 border-amber-500/25'
      : 'bg-amber-50 border-amber-200',
    slate: darkMode
      ? 'bg-slate-800/40 border-slate-700/60'
      : 'bg-slate-100 border-slate-200',
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`rounded-xl border px-3 py-2.5 flex items-center justify-between transition-colors ${toneClasses[tone]} ${className}`}
    >
      <div>
        <div className="text-[11px] font-medium opacity-70">{label}</div>
        <motion.div
          key={value}
          initial={{ scale: 1.25, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="text-lg sm:text-xl font-extrabold font-mono"
        >
          {value}
        </motion.div>
      </div>
      {icon && <div className="shrink-0">{icon}</div>}
    </motion.div>
  );
};
