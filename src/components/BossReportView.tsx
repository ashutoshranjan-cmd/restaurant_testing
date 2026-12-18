import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bug,
  Users,
  Activity,
  CheckCircle2,
  AlertOctagon,
  Printer,
  PieChart,
  BarChart2,
  Eye,
  Globe,
  Smartphone,
} from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';
import { ActivityLog, Language, PlatformFilter, TESTER_NAMES, TestCase } from '../types';
import { getTestPlatform } from '../lib/platform';
import {
  PRIORITY_LABELS,
  SECTION_LABELS_HI,
  SECTIONS_LIST,
  STATUS_LABELS,
  t,
} from '../i18n';
import { PRIORITY_STYLES, STATUS_STYLES } from './TestCaseCard';

interface BossReportViewProps {
  testCases: TestCase[];
  activityLogs: ActivityLog[];
  lang: Language;
  darkMode: boolean;
}

export const BossReportView: React.FC<BossReportViewProps> = ({
  testCases,
  activityLogs,
  lang,
  darkMode,
}) => {
  const [bossListFilter, setBossListFilter] = useState<'all' | 'checked' | 'unchecked'>('all');
  const [bossPlatformFilter, setBossPlatformFilter] = useState<PlatformFilter>('all');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const cardBg = darkMode
    ? 'bg-slate-900/80 backdrop-blur-xl border-slate-800 text-slate-100'
    : 'bg-white/95 backdrop-blur-xl border-emerald-900/10 text-slate-900';

  const total = testCases.length || 1;
  const working = testCases.filter((c) => c.status === 'Working').length;
  const notWorking = testCases.filter((c) => c.status === 'Not Working').length;
  const partial = testCases.filter((c) => c.status === 'Partially Working').length;
  const blocked = testCases.filter((c) => c.status === 'Blocked').length;
  const notTested = testCases.filter((c) => c.status === 'Not Tested Yet').length;

  // Donut chart math
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const segments = [
    { key: 'Working', count: working, color: '#10b981', label: STATUS_LABELS.Working[lang] },
    { key: 'Partially Working', count: partial, color: '#f59e0b', label: STATUS_LABELS['Partially Working'][lang] },
    { key: 'Not Working', count: notWorking, color: '#f43f5e', label: STATUS_LABELS['Not Working'][lang] },
    { key: 'Blocked', count: blocked, color: '#64748b', label: STATUS_LABELS.Blocked[lang] },
    { key: 'Not Tested Yet', count: notTested, color: darkMode ? '#1e293b' : '#e2e8f0', label: STATUS_LABELS['Not Tested Yet'][lang] },
  ];

  let cumulativeOffset = 0;

  // Critical & High bugs / blockers
  const bugs = testCases.filter(
    (c) =>
      c.status === 'Not Working' ||
      c.status === 'Partially Working' ||
      c.status === 'Blocked'
  );

  // Tester stats (all 4 testers)
  const testerStats = TESTER_NAMES.map((name) => {
    const mine = testCases.filter((c) => c.testedBy === name);
    const ok = mine.filter((c) => c.status === 'Working').length;
    const issues = mine.filter(
      (c) => c.status === 'Not Working' || c.status === 'Partially Working'
    ).length;
    return { name, total: mine.length, working: ok, bugs: issues };
  });
  const maxTesterCount = Math.max(1, ...testerStats.map((tr) => tr.total));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header Banner */}
      <div
        className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${cardBg}`}
      >
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            {t(lang, 'bossReportTitle')}
          </h2>
          <p className="text-xs sm:text-sm opacity-70">{t(lang, 'bossReportSubtitle')}</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F4D3A] text-white px-3.5 py-2 text-xs font-bold hover:opacity-90 cursor-pointer print:hidden"
        >
          <Printer className="h-4 w-4" />
          {lang === 'hi' ? 'रिपोर्ट प्रिंट / PDF' : 'Print / Save PDF'}
        </button>
      </div>

      {/* Graphs Row: Donut Chart + Section Stacked Bar Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Donut Chart */}
        <div className={`lg:col-span-4 rounded-2xl border p-5 flex flex-col justify-between ${cardBg}`}>
          <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
            <PieChart className="h-4 w-4 text-emerald-500" />
            {lang === 'hi' ? 'टेस्ट नतीजों का ग्राफ़' : 'Test Results Graph'}
          </h3>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-6 my-auto">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 140 140" className="h-36 w-36 -rotate-90">
                {segments.map((seg) => {
                  const segLength = (seg.count / total) * circumference;
                  const dashOffset = -cumulativeOffset;
                  cumulativeOffset += segLength;
                  if (seg.count === 0) return null;
                  return (
                    <motion.circle
                      key={seg.key}
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="18"
                      strokeDasharray={`${segLength} ${circumference}`}
                      strokeDashoffset={dashOffset}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold font-mono leading-none">
                  {Math.round((working / total) * 100)}%
                </span>
                <span className="text-[10px] opacity-65 mt-0.5">{t(lang, 'passRate')}</span>
              </div>
            </div>

            <div className="space-y-2 w-full">
              {segments.map((seg) => (
                <div key={seg.key} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="opacity-85">{seg.label}</span>
                  </div>
                  <span className="font-mono font-bold">
                    {seg.count} ({Math.round((seg.count / total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section-Wise Bar Graph */}
        <div className={`lg:col-span-8 rounded-2xl border p-5 ${cardBg}`}>
          <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
            <BarChart2 className="h-4 w-4 text-sky-500" />
            {lang === 'hi' ? 'सेक्शन के अनुसार ग्राफ़' : 'Section-Wise Progress Graph'}
          </h3>

          <div className="space-y-2.5">
            {SECTIONS_LIST.map((sec) => {
              const secCases = testCases.filter((c) => c.section === sec);
              const secTotal = secCases.length || 1;
              const secOk = secCases.filter((c) => c.status === 'Working').length;
              const secPartial = secCases.filter((c) => c.status === 'Partially Working').length;
              const secBad = secCases.filter((c) => c.status === 'Not Working').length;
              const label = lang === 'hi' ? SECTION_LABELS_HI[sec] ?? sec : sec;

              return (
                <div key={sec} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold truncate pr-2">{label}</span>
                    <span className="font-mono text-[11px] opacity-75 shrink-0">
                      {secOk}/{secTotal} {t(lang, 'working')}
                    </span>
                  </div>
                  <div
                    className={`h-2.5 w-full rounded-full overflow-hidden flex ${
                      darkMode ? 'bg-slate-800' : 'bg-slate-100'
                    }`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(secOk / secTotal) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-emerald-500"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(secPartial / secTotal) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-amber-400"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(secBad / secTotal) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-rose-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Problems Found + Tester Bar Graph & Recent Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Problems Found */}
        <div className={`lg:col-span-2 rounded-2xl border p-5 ${cardBg}`}>
          <h3 className="text-sm font-bold flex items-center gap-2 mb-3">
            <Bug className="h-4 w-4 text-rose-500" />
            {t(lang, 'criticalBlockers')} ({bugs.length})
          </h3>
          {bugs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-current/20 p-6 text-center text-xs opacity-65">
              {t(lang, 'noBugsYet')}
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {bugs.map((b) => (
                <div
                  key={b.id}
                  className="rounded-xl border border-current/10 p-3 flex flex-col gap-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                        {b.id}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          PRIORITY_STYLES[b.priority]
                        }`}
                      >
                        {PRIORITY_LABELS[b.priority][lang]}
                      </span>
                      <span className="text-xs font-bold">
                        {lang === 'hi' ? b.featureHi : b.feature}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                        STATUS_STYLES[b.status].badge
                      }`}
                    >
                      {STATUS_LABELS[b.status][lang]}
                    </span>
                  </div>
                  <div className="text-[11px] opacity-65">
                    {lang === 'hi' ? SECTION_LABELS_HI[b.section] ?? b.section : b.section}
                    {b.testedBy ? ` • ${b.testedBy}` : ''}
                  </div>
                  {b.reason && (
                    <div className="text-xs rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-300 p-2 flex items-start gap-1.5">
                      <AlertOctagon className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{b.reason}</span>
                    </div>
                  )}
                  {b.screenshot && (
                    <div className="flex items-center gap-2 pt-1">
                      <img
                        src={b.screenshot}
                        alt={b.id}
                        onClick={() => setPreviewImage(b.screenshot!)}
                        className="h-12 w-16 rounded-lg border border-current/20 object-cover cursor-zoom-in"
                      />
                      <button
                        type="button"
                        onClick={() => setPreviewImage(b.screenshot!)}
                        className="inline-flex items-center gap-1 rounded-lg border border-current/20 px-2.5 py-1 text-[11px] font-bold hover:bg-current/10 cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        {lang === 'hi' ? 'फ़ोटो देखें' : 'View Image'}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tester Bar Graph + Recent Updates */}
        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 ${cardBg}`}>
            <h3 className="text-sm font-bold flex items-center gap-2 mb-3">
              <Users className="h-4 w-4 text-emerald-500" />
              {t(lang, 'testerLeaderboard')}
            </h3>
            <div className="space-y-3">
              {testerStats.map((tr) => (
                <div key={tr.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">{tr.name}</span>
                    <span className="font-mono text-[11px]">
                      <span className="text-emerald-500 font-bold">{tr.working} ✓</span>
                      {tr.bugs > 0 && (
                        <span className="text-rose-500 font-bold ml-2">{tr.bugs} ✕</span>
                      )}
                      <span className="opacity-60 ml-1.5">({tr.total})</span>
                    </span>
                  </div>
                  <div
                    className={`h-2 w-full rounded-full overflow-hidden flex ${
                      darkMode ? 'bg-slate-800' : 'bg-slate-100'
                    }`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(tr.working / maxTesterCount) * 100}%` }}
                      transition={{ duration: 0.45 }}
                      className="h-full bg-emerald-500"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(tr.bugs / maxTesterCount) * 100}%` }}
                      transition={{ duration: 0.45 }}
                      className="h-full bg-rose-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-2xl border p-5 ${cardBg}`}>
            <h3 className="text-sm font-bold flex items-center gap-2 mb-3">
              <Activity className="h-4 w-4 text-sky-500" />
              {t(lang, 'recentActivity')}
            </h3>
            {activityLogs.length === 0 ? (
              <p className="text-xs opacity-65">
                {lang === 'hi'
                  ? 'टेस्टिंग अपडेट यहाँ दिखेंगे।'
                  : 'Test updates will appear here in real time.'}
              </p>
            ) : (
              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                {activityLogs.slice(0, 15).map((log) => (
                  <div
                    key={log.id}
                    className="text-xs border-b border-current/10 pb-1.5 last:border-0"
                  >
                    <span className="font-bold">{log.testerName}</span>{' '}
                    <span className="opacity-70">marked</span>{' '}
                    <span className="font-mono font-bold">{log.testId}</span>{' '}
                    <span className="opacity-70">→</span>{' '}
                    <span className="font-semibold">{log.newStatus}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* All Test Cases & Checked Status Table */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-bold flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            {lang === 'hi' ? 'सभी टेस्ट केस और स्थिति' : 'All Test Cases & Status'} ({testCases.length})
          </h3>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Web / App Toggle */}
            <div
              className={`inline-flex rounded-full p-0.5 border ${
                darkMode
                  ? 'bg-slate-800/80 border-slate-700'
                  : 'bg-slate-100 border-slate-200'
              }`}
            >
              {(
                [
                  { id: 'all', label: lang === 'hi' ? 'सभी' : 'All' },
                  { id: 'web', label: lang === 'hi' ? 'वेब' : 'Web', icon: <Globe className="h-3 w-3" /> },
                  { id: 'app', label: lang === 'hi' ? 'ऐप' : 'App', icon: <Smartphone className="h-3 w-3" /> },
                ] as { id: PlatformFilter; label: string; icon?: React.ReactNode }[]
              ).map((pf) => (
                <button
                  key={pf.id}
                  type="button"
                  onClick={() => setBossPlatformFilter(pf.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-bold transition-all cursor-pointer ${
                    bossPlatformFilter === pf.id
                      ? 'bg-[#1F4D3A] text-white shadow-sm'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {pf.icon}
                  {pf.label}
                </button>
              ))}
            </div>

            {(
              [
                { id: 'all', label: lang === 'hi' ? `सभी (${testCases.length})` : `All (${testCases.length})` },
                {
                  id: 'checked',
                  label:
                    lang === 'hi'
                      ? `चेक किए गए (${testCases.length - notTested})`
                      : `Checked (${testCases.length - notTested})`,
                },
                {
                  id: 'unchecked',
                  label:
                    lang === 'hi'
                      ? `चेक नहीं हुए (${notTested})`
                      : `Not Checked (${notTested})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBossListFilter(tab.id)}
                className={`rounded-full px-3 py-1 font-semibold transition-colors cursor-pointer ${
                  bossListFilter === tab.id
                    ? 'bg-emerald-600 text-white'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto max-h-[460px] overflow-y-auto rounded-xl border border-current/10">
          <table className="w-full text-left border-collapse text-xs">
            <thead
              className={`sticky top-0 z-10 ${
                darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
              }`}
            >
              <tr>
                <th className="py-2.5 px-3 font-bold">#</th>
                <th className="py-2.5 px-3 font-bold">ID</th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'hi' ? 'सेक्शन' : 'Section'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'hi' ? 'फ़ीचर' : 'Test Case'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'hi' ? 'प्लेटफ़ॉर्म' : 'Platform'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'hi' ? 'चेक करने वाला' : 'Checked By'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'hi' ? 'नतीजा' : 'Status'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'hi' ? 'फ़ोटो' : 'Image'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-current/10">
              {testCases
                .map((tc, idx) => ({ tc, num: idx + 1 }))
                .filter(({ tc }) => {
                  if (bossPlatformFilter !== 'all' && getTestPlatform(tc) !== bossPlatformFilter) {
                    return false;
                  }
                  if (bossListFilter === 'checked') return tc.status !== 'Not Tested Yet';
                  if (bossListFilter === 'unchecked') return tc.status === 'Not Tested Yet';
                  return true;
                })
                .map(({ tc, num }) => {
                  const pf = getTestPlatform(tc);
                  return (
                  <tr
                    key={tc.id}
                    className={
                      darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'
                    }
                  >
                    <td className="py-2 px-3 font-mono opacity-70">#{num}</td>
                    <td className="py-2 px-3 font-mono font-bold">{tc.id}</td>
                    <td className="py-2 px-3 opacity-75 whitespace-nowrap">
                      {lang === 'hi' ? SECTION_LABELS_HI[tc.section] ?? tc.section : tc.section}
                    </td>
                    <td className="py-2 px-3 font-semibold">
                      {lang === 'hi' ? tc.featureHi : tc.feature}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          pf === 'app'
                            ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30'
                            : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30'
                        }`}
                      >
                        {pf === 'app' ? 'App' : 'Web'}
                      </span>
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      {tc.testedBy || <span className="opacity-40">—</span>}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          STATUS_STYLES[tc.status].badge
                        }`}
                      >
                        {STATUS_STYLES[tc.status].icon}
                        {STATUS_LABELS[tc.status][lang]}
                      </span>
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      {tc.screenshot ? (
                        <button
                          type="button"
                          onClick={() => setPreviewImage(tc.screenshot!)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-2 py-1 text-[11px] font-bold hover:bg-emerald-500/20 cursor-pointer"
                        >
                          <Eye className="h-3 w-3" />
                          {lang === 'hi' ? 'देखें' : 'View'}
                        </button>
                      ) : (
                        <span className="opacity-40">—</span>
                      )}
                    </td>
                  </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fullscreen Zoomable Image Lightbox */}
      <ImageLightbox
        src={previewImage}
        alt="Test case screenshot"
        onClose={() => setPreviewImage(null)}
      />
    </motion.div>
  );
};
