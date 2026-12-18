import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Flame,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Ban,
  Keyboard,
  SkipForward,
} from 'lucide-react';
import { Language, TestCase, TestStatus } from '../types';
import {
  PRIORITY_LABELS,
  SECTION_LABELS_HI,
  STATUS_LABELS,
  t,
} from '../i18n';
import { PRIORITY_STYLES, STATUS_STYLES } from './TestCaseCard';

interface FocusQuestViewProps {
  cases: TestCase[];
  lang: Language;
  darkMode: boolean;
  streak: number;
  xp: number;
  onUpdate: (id: string, patch: Partial<TestCase>, triggerConfetti?: boolean) => void;
}

export const FocusQuestView: React.FC<FocusQuestViewProps> = ({
  cases,
  lang,
  darkMode,
  streak,
  xp,
  onUpdate,
}) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const safeIndex = Math.min(index, Math.max(0, cases.length - 1));
  const current = cases[safeIndex];

  const goNext = () => {
    if (safeIndex < cases.length - 1) {
      setDirection(1);
      setIndex(safeIndex + 1);
    }
  };

  const goPrev = () => {
    if (safeIndex > 0) {
      setDirection(-1);
      setIndex(safeIndex - 1);
    }
  };

  const markAndAdvance = (status: TestStatus) => {
    if (!current) return;
    const celebrate = status === 'Working' && current.status !== 'Working';
    onUpdate(current.id, { status }, celebrate);
    if (status === 'Working' || status === 'Blocked') {
      setTimeout(goNext, 260);
    }
  };

  // Keyboard shortcuts (ignored when typing in input/textarea)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === '1') markAndAdvance('Working');
      else if (e.key === '2') markAndAdvance('Not Working');
      else if (e.key === '3') markAndAdvance('Partially Working');
      else if (e.key === '4') markAndAdvance('Blocked');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  if (!current) {
    return (
      <div className="rounded-2xl border p-12 text-center opacity-75">
        <p className="text-base font-bold">{t(lang, 'emptyStateTitle')}</p>
        <p className="text-sm mt-1">{t(lang, 'emptyStateDesc')}</p>
      </div>
    );
  }

  const featureTitle = lang === 'hi' ? current.featureHi : current.feature;
  const stepsText = lang === 'hi' ? current.stepsHi : current.steps;
  const expectedText = lang === 'hi' ? current.expectedResultHi : current.expectedResult;
  const sectionTitle =
    lang === 'hi' ? SECTION_LABELS_HI[current.section] ?? current.section : current.section;

  const cardBg = darkMode
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-emerald-900/10 text-slate-900';

  const inputBg = darkMode
    ? 'bg-slate-800 border-slate-700 text-slate-100'
    : 'bg-slate-50 border-slate-200 text-slate-900';

  return (
    <div className="space-y-4">
      {/* Quest Gamification Header */}
      <div
        className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${cardBg}`}
      >
        <div>
          <h3 className="text-base font-extrabold flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-500" />
            {t(lang, 'focusModeTitle')}
          </h3>
          <p className="text-xs opacity-70">{t(lang, 'focusModeDesc')}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-xl bg-orange-500/15 text-orange-600 dark:text-orange-300 px-3 py-1.5 text-xs font-bold">
            <Flame className="h-4 w-4" />
            <span>
              {streak} {t(lang, 'streakLabel')}
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 px-3 py-1.5 text-xs font-bold">
            <Zap className="h-4 w-4" />
            <span>
              {xp} {t(lang, 'xpLabel')}
            </span>
          </div>
          <div className="font-mono text-sm font-extrabold px-3 py-1.5 rounded-xl bg-[#1F4D3A] text-white">
            {safeIndex + 1} / {cases.length}
          </div>
        </div>
      </div>

      {/* Animated Single Card */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -direction * 40, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className={`rounded-3xl border p-5 sm:p-7 shadow-md space-y-5 ${cardBg}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-extrabold px-3 py-1 rounded-lg bg-[#1F4D3A] text-white">
                  {current.id}
                </span>
                <span
                  className={`text-xs font-bold uppercase px-2.5 py-1 rounded-full ${
                    PRIORITY_STYLES[current.priority]
                  }`}
                >
                  {PRIORITY_LABELS[current.priority][lang]}
                </span>
                <span className="text-xs font-medium opacity-70">{sectionTitle}</span>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                  STATUS_STYLES[current.status].badge
                }`}
              >
                {STATUS_STYLES[current.status].icon}
                {STATUS_LABELS[current.status][lang]}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {featureTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`rounded-2xl p-4 border ${
                  darkMode
                    ? 'bg-slate-800/60 border-slate-700'
                    : 'bg-[#FAF9F6] border-slate-200'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2">
                  {t(lang, 'stepsTitle')}
                </div>
                <div className="whitespace-pre-line text-sm leading-relaxed">
                  {stepsText}
                </div>
              </div>

              <div
                className={`rounded-2xl p-4 border ${
                  darkMode
                    ? 'bg-emerald-950/30 border-emerald-900/60'
                    : 'bg-emerald-50/80 border-emerald-200'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                  {t(lang, 'expectedTitle')}
                </div>
                <p className="text-sm leading-relaxed">{expectedText}</p>
              </div>
            </div>

            {/* Big Tactile Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => markAndAdvance('Working')}
                className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-4 font-bold text-sm shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span>1. {STATUS_LABELS.Working[lang]}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => markAndAdvance('Not Working')}
                className="flex items-center justify-center gap-2 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white py-3.5 px-4 font-bold text-sm shadow-sm cursor-pointer"
              >
                <XCircle className="h-5 w-5" />
                <span>2. {STATUS_LABELS['Not Working'][lang]}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => markAndAdvance('Partially Working')}
                className="flex items-center justify-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white py-3.5 px-4 font-bold text-sm shadow-sm cursor-pointer"
              >
                <AlertTriangle className="h-5 w-5" />
                <span>3. {STATUS_LABELS['Partially Working'][lang]}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => markAndAdvance('Blocked')}
                className="flex items-center justify-center gap-2 rounded-2xl bg-slate-600 hover:bg-slate-700 text-white py-3.5 px-4 font-bold text-sm shadow-sm cursor-pointer"
              >
                <Ban className="h-5 w-5" />
                <span>4. {STATUS_LABELS.Blocked[lang]}</span>
              </motion.button>
            </div>

            {/* Reason input if bug */}
            {(current.status === 'Not Working' ||
              current.status === 'Partially Working' ||
              current.reason) && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-rose-500">
                  {t(lang, 'reasonTitle')}
                </label>
                <textarea
                  rows={2}
                  value={current.reason}
                  onChange={(e) => onUpdate(current.id, { reason: e.target.value })}
                  placeholder={t(lang, 'reasonPlaceholder')}
                  className={`w-full rounded-xl border p-3 text-sm ${inputBg}`}
                />
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-current/10">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 rounded-xl border border-current/20 px-4 py-2 text-xs font-bold disabled:opacity-35 hover:bg-current/5 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                {t(lang, 'prevCase')}
              </button>

              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs opacity-60">
                <Keyboard className="h-3.5 w-3.5" />
                {t(lang, 'shortcutsHint')}
              </span>

              <button
                type="button"
                disabled={safeIndex >= cases.length - 1}
                onClick={goNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F4D3A] text-white px-4 py-2 text-xs font-bold disabled:opacity-35 hover:opacity-90 cursor-pointer"
              >
                {t(lang, 'nextCase')}
                <SkipForward className="h-4 w-4" />
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

