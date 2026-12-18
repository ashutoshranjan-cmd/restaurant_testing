import React from 'react';
import { motion } from 'framer-motion';
import {
  Filter,
  Download,
  X,
  Flame,
  Bug,
  RefreshCw,
  Globe,
  Smartphone,
} from 'lucide-react';
import {
  Language,
  PlatformFilter,
  Priority,
  QuickPreset,
  RecheckStatus,
  TESTER_NAMES,
  TestStatus,
} from '../types';
import {
  PRIORITY_LABELS,
  RECHECK_LABELS,
  SECTION_LABELS_HI,
  SECTIONS_LIST,
  STATUS_LABELS,
  t,
} from '../i18n';

interface FilterBarProps {
  lang: Language;
  darkMode: boolean;
  selectedSection: string;
  onSectionChange: (v: string) => void;
  selectedStatus: string;
  onStatusChange: (v: string) => void;
  selectedPriority: string;
  onPriorityChange: (v: string) => void;
  selectedRecheck: string;
  onRecheckChange: (v: string) => void;
  selectedTester: string;
  onTesterChange: (v: string) => void;
  quickPreset: QuickPreset;
  onQuickPresetChange: (p: QuickPreset) => void;
  platformFilter: PlatformFilter;
  onPlatformFilterChange: (p: PlatformFilter) => void;
  filteredCount: number;
  totalCount: number;
  onExportCsv: () => void;
  onExportJson: () => void;
  onClearAllFilters: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  lang,
  darkMode,
  selectedSection,
  onSectionChange,
  selectedStatus,
  onStatusChange,
  selectedPriority,
  onPriorityChange,
  selectedRecheck,
  onRecheckChange,
  selectedTester,
  onTesterChange,
  quickPreset,
  onQuickPresetChange,
  platformFilter,
  onPlatformFilterChange,
  filteredCount,
  totalCount,
  onExportCsv,
  onExportJson,
  onClearAllFilters,
}) => {
  const panelBg = darkMode
    ? 'bg-slate-900/75 backdrop-blur-xl border-slate-800/90 text-slate-100 shadow-lg shadow-black/20'
    : 'bg-white/90 backdrop-blur-xl border-emerald-900/10 text-slate-900 shadow-sm';

  const inputBg = darkMode
    ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-400'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400';

  const presets: { id: QuickPreset; label: string; icon?: React.ReactNode }[] = [
    { id: 'all', label: t(lang, 'presetAll') },
    {
      id: 'critical_untested',
      label: t(lang, 'presetCritical'),
      icon: <Flame className="h-3.5 w-3.5 text-orange-500" />,
    },
    {
      id: 'bugs',
      label: t(lang, 'presetBugs'),
      icon: <Bug className="h-3.5 w-3.5 text-rose-500" />,
    },
    {
      id: 'needs_recheck',
      label: t(lang, 'presetRecheck'),
      icon: <RefreshCw className="h-3.5 w-3.5 text-sky-500" />,
    },
  ];

  const hasActiveFilters =
    selectedSection !== 'all' ||
    selectedStatus !== 'all' ||
    selectedPriority !== 'all' ||
    selectedRecheck !== 'all' ||
    selectedTester !== 'all' ||
    platformFilter !== 'all' ||
    quickPreset !== 'all';

  return (
    <div className={`rounded-2xl border p-4 shadow-sm space-y-3 ${panelBg}`}>
      {/* Quick Presets + Web/App Toggle + Export */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Web / App Toggle */}
          <div
            className={`inline-flex rounded-full p-0.5 border mr-1 ${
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
            ).map((pf) => {
              const active = platformFilter === pf.id;
              return (
                <button
                  key={pf.id}
                  type="button"
                  onClick={() => onPlatformFilterChange(pf.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1F4D3A] text-white shadow-sm'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {pf.icon}
                  {pf.label}
                </button>
              );
            })}
          </div>

          {presets.map((p) => {
            const active = quickPreset === p.id;
            return (
              <motion.button
                key={p.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onQuickPresetChange(p.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {p.icon}
                {p.label}
              </motion.button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportCsv}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
              darkMode
                ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            {t(lang, 'exportCsv')}
          </button>

          <button
            type="button"
            onClick={onExportJson}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
              darkMode
                ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            {t(lang, 'exportJson')}
          </button>
        </div>
      </div>

      {/* Dropdown Filters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <select
            value={selectedSection}
            onChange={(e) => onSectionChange(e.target.value)}
            className={`w-full rounded-xl border px-2.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${inputBg}`}
          >
            <option value="all">{t(lang, 'allSections')}</option>
            {SECTIONS_LIST.map((s) => (
              <option key={s} value={s}>
                {lang === 'hi' ? SECTION_LABELS_HI[s] ?? s : s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className={`w-full rounded-xl border px-2.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${inputBg}`}
          >
            <option value="all">{t(lang, 'allStatuses')}</option>
            {(Object.keys(STATUS_LABELS) as TestStatus[]).map((st) => (
              <option key={st} value={st}>
                {STATUS_LABELS[st][lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedPriority}
            onChange={(e) => onPriorityChange(e.target.value)}
            className={`w-full rounded-xl border px-2.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${inputBg}`}
          >
            <option value="all">{t(lang, 'allPriorities')}</option>
            {(Object.keys(PRIORITY_LABELS) as Priority[]).map((pr) => (
              <option key={pr} value={pr}>
                {PRIORITY_LABELS[pr][lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedTester}
            onChange={(e) => onTesterChange(e.target.value)}
            className={`w-full rounded-xl border px-2.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${inputBg}`}
          >
            <option value="all">
              {lang === 'hi' ? 'सभी टेस्टर' : 'All Testers'}
            </option>
            {TESTER_NAMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bottom meta row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 opacity-60" />
          <span className="opacity-75">
            {t(lang, 'showingCount')}{' '}
            <strong className="font-mono">{filteredCount}</strong> {t(lang, 'ofCount')}{' '}
            <strong className="font-mono">{totalCount}</strong> {t(lang, 'cases')}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAllFilters}
              className="ml-1 inline-flex items-center gap-1 rounded-full bg-rose-500/15 text-rose-500 px-2.5 py-0.5 font-semibold hover:bg-rose-500/25 cursor-pointer"
            >
              <X className="h-3 w-3" />
              {t(lang, 'clearFilters')}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="opacity-65">{t(lang, 'filterRecheck')}:</span>
          <select
            value={selectedRecheck}
            onChange={(e) => onRecheckChange(e.target.value)}
            className={`rounded-lg border px-2 py-1 text-xs focus:outline-none ${inputBg}`}
          >
            <option value="all">{t(lang, 'allRechecks')}</option>
            {(Object.keys(RECHECK_LABELS) as RecheckStatus[]).map((rc) => (
              <option key={rc} value={rc}>
                {RECHECK_LABELS[rc][lang]}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
