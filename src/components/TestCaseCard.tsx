import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Ban,
  Clock,
  ChevronDown,
  User,
  Calendar,
  MessageSquareWarning,
  StickyNote,
  Check,
  ImagePlus,
  Trash2,
  Info,
  Save,
  RotateCcw,
  Eye,
  Lock,
  Unlock,
} from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';
import {
  Language,
  Priority,
  TESTER_NAMES,
  TestCase,
  TestStatus,
} from '../types';
import {
  PRIORITY_LABELS,
  SECTION_LABELS_HI,
  STATUS_LABELS,
  t,
} from '../i18n';
import { getTestPlatform } from '../lib/platform';

interface TestCaseCardProps {
  testCase: TestCase;
  sequenceNumber: number;
  lang: Language;
  darkMode: boolean;
  isUnlocked: boolean;
  onRequestUnlock: (id: string, afterUnlock?: () => void) => void;
  onLockCard: (id: string) => void;
  onUpdate: (id: string, patch: Partial<TestCase>, triggerConfetti?: boolean) => void;
  onRequestReset: (id: string) => void;
  defaultExpanded?: boolean;
}

export const STATUS_STYLES: Record<
  TestStatus,
  { badge: string; border: string; icon: React.ReactNode }
> = {
  Working: {
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    border: 'border-l-4 border-l-emerald-500',
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />,
  },
  'Not Working': {
    badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    border: 'border-l-4 border-l-rose-500',
    icon: <XCircle className="h-3.5 w-3.5 text-rose-500" />,
  },
  'Partially Working': {
    badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
    border: 'border-l-4 border-l-amber-400',
    icon: <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />,
  },
  Blocked: {
    badge: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30',
    border: 'border-l-4 border-l-slate-500',
    icon: <Ban className="h-3.5 w-3.5 text-slate-400" />,
  },
  'Not Tested Yet': {
    badge: 'bg-slate-200/70 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border-slate-300/60 dark:border-slate-700',
    border: 'border-l-4 border-l-slate-300 dark:border-l-slate-700',
    icon: <Clock className="h-3.5 w-3.5 opacity-60" />,
  },
};

export const PRIORITY_STYLES: Record<Priority, string> = {
  Critical: 'bg-rose-600 text-white shadow-sm shadow-rose-500/20',
  High: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border border-orange-500/30',
  Medium: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30',
  Low: 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border border-slate-500/20',
};

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export const TestCaseCard: React.FC<TestCaseCardProps> = ({
  testCase,
  sequenceNumber,
  lang,
  darkMode,
  isUnlocked,
  onRequestUnlock,
  onLockCard,
  onUpdate,
  onRequestReset,
  defaultExpanded = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [showButtonInfo, setShowButtonInfo] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const featureTitle = lang === 'hi' ? testCase.featureHi : testCase.feature;
  const stepsText = lang === 'hi' ? testCase.stepsHi : testCase.steps;
  const expectedText = lang === 'hi' ? testCase.expectedResultHi : testCase.expectedResult;
  const sectionTitle =
    lang === 'hi' ? SECTION_LABELS_HI[testCase.section] ?? testCase.section : testCase.section;

  const stepLines = stepsText.split('\n').filter((l) => l.trim().length > 0);
  const needsReason =
    testCase.status === 'Not Working' || testCase.status === 'Partially Working';

  const today = new Date().toISOString().slice(0, 10);
  const displayDate = testCase.testDate || today;
  const platform = getTestPlatform(testCase);
  const isLocked =
    testCase.status !== 'Not Tested Yet' &&
    testCase.testedBy.trim() !== '' &&
    !isUnlocked;

  const cardBg = darkMode
    ? 'bg-slate-900/75 backdrop-blur-xl border-slate-800/90 hover:border-emerald-500/40 text-slate-100 shadow-md shadow-black/20'
    : 'bg-white/95 backdrop-blur-xl border-slate-200/80 hover:border-emerald-400 text-slate-900 shadow-sm';

  const inputBg = darkMode
    ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder:text-slate-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400';

  const guardedUpdate = (patch: Partial<TestCase>, triggerConfetti = false) => {
    if (isLocked) {
      onRequestUnlock(testCase.id, () => onUpdate(testCase.id, patch, triggerConfetti));
      return;
    }
    onUpdate(testCase.id, patch, triggerConfetti);
  };

  const handleStatusClick = (newStatus: TestStatus, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const shouldCelebrate = newStatus === 'Working' && testCase.status !== 'Working';
    if (isLocked) {
      onRequestUnlock(testCase.id, () => {
        onUpdate(testCase.id, { status: newStatus }, shouldCelebrate);
        if (
          (newStatus === 'Not Working' || newStatus === 'Partially Working') &&
          !expanded
        ) {
          setExpanded(true);
        }
      });
      return;
    }
    onUpdate(testCase.id, { status: newStatus }, shouldCelebrate);
    if (
      (newStatus === 'Not Working' || newStatus === 'Partially Working') &&
      !expanded
    ) {
      setExpanded(true);
    }
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > MAX_IMAGE_BYTES) {
      setImageError(
        lang === 'hi'
          ? 'फ़ोटो का आकार 2 MB से अधिक है! कृपया 2 MB से छोटी फ़ोटो अपलोड करें।'
          : 'Image is larger than 2 MB! Please upload an image under 2 MB.'
      );
      setTimeout(() => setImageError(null), 4500);
      return;
    }

    setImageError(null);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      guardedUpdate({ screenshot: dataUrl });
    } catch {
      setImageError(
        lang === 'hi'
          ? 'फ़ोटो अपलोड नहीं हो सकी। कृपया दूसरी फ़ोटो चुनें।'
          : 'Could not read this image. Please try another file.'
      );
      setTimeout(() => setImageError(null), 4500);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={`rounded-2xl border overflow-hidden transition-colors ${cardBg} ${
        STATUS_STYLES[testCase.status].border
      }`}
    >
      {/* Card Header */}
      <div
        onClick={() => setExpanded((v) => !v)}
        className="p-3.5 sm:p-4 flex flex-col gap-2.5 cursor-pointer select-none"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-slate-500/15 text-slate-700 dark:text-slate-200 border border-current/10">
                #{sequenceNumber}
              </span>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                {testCase.id}
              </span>
              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  PRIORITY_STYLES[testCase.priority]
                }`}
              >
                {PRIORITY_LABELS[testCase.priority][lang]}
              </span>
              <span className="text-[11px] opacity-60 truncate max-w-[190px]">
                {sectionTitle}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  platform === 'app'
                    ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30'
                    : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30'
                }`}
              >
                {platform === 'app' ? 'App' : 'Web'}
              </span>
            </div>

            <h3 className="text-sm sm:text-base font-bold leading-snug">
              {featureTitle}
            </h3>
          </div>

          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.22 }}
            className="p-1 opacity-60 shrink-0"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </div>

        {/* Inline Status Text Buttons + Info (i) Button */}
        <div className="flex flex-col gap-2 pt-1.5 border-t border-current/5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { st: 'Working' as TestStatus, activeCls: 'bg-emerald-600 text-white border-emerald-500' },
                  { st: 'Not Working' as TestStatus, activeCls: 'bg-rose-600 text-white border-rose-500' },
                  { st: 'Partially Working' as TestStatus, activeCls: 'bg-amber-500 text-white border-amber-400' },
                  { st: 'Blocked' as TestStatus, activeCls: 'bg-slate-600 text-white border-slate-500' },
                ]
              ).map(({ st, activeCls }) => {
                const active = testCase.status === st;
                return (
                  <motion.button
                    key={st}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={(e) => handleStatusClick(st, e)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                      active
                        ? activeCls
                        : darkMode
                        ? 'bg-slate-800/70 border-slate-700/80 text-slate-200 hover:bg-slate-700'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{STATUS_LABELS[st][lang]}</span>
                  </motion.button>
                );
              })}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowButtonInfo((v) => !v);
                }}
                title={lang === 'hi' ? 'कौन सा बटन कब दबाएँ?' : 'When to use which button'}
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold transition-colors cursor-pointer ${
                  showButtonInfo
                    ? 'bg-sky-500 text-white border-sky-500'
                    : darkMode
                    ? 'bg-slate-800 border-slate-700 text-sky-400 hover:bg-slate-700'
                    : 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100'
                }`}
              >
                <Info className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {testCase.testedBy && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-[11px] font-bold">
                  <User className="h-3 w-3" />
                  {lang === 'hi'
                    ? `${testCase.testedBy} द्वारा जाँचा गया`
                    : `Done by ${testCase.testedBy}`}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  STATUS_STYLES[testCase.status].badge
                }`}
              >
                {STATUS_LABELS[testCase.status][lang]}
              </span>
              {testCase.status !== 'Not Tested Yet' && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isLocked) {
                      onRequestUnlock(testCase.id);
                    } else {
                      onLockCard(testCase.id);
                    }
                  }}
                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border cursor-pointer ${
                    isLocked
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/25'
                      : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  }`}
                  title={
                    isLocked
                      ? lang === 'hi'
                        ? 'लॉक है — एडिट करने के लिए अनलॉक करें'
                        : 'Locked — Click to unlock with password'
                      : lang === 'hi'
                      ? 'अनलॉक है — लॉक करने के लिए क्लिक करें'
                      : 'Unlocked — Click to lock'
                  }
                >
                  {isLocked ? (
                    <>
                      <Lock className="h-2.5 w-2.5" />
                      {lang === 'hi' ? 'लॉक' : 'Locked'}
                    </>
                  ) : (
                    <>
                      <Unlock className="h-2.5 w-2.5" />
                      {lang === 'hi' ? 'अनलॉक' : 'Unlocked'}
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {showButtonInfo && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="overflow-hidden"
              >
                <div
                  className={`rounded-xl border p-2.5 text-[11px] space-y-1 ${
                    darkMode
                      ? 'bg-sky-950/40 border-sky-800/60 text-sky-100'
                      : 'bg-sky-50 border-sky-200 text-sky-950'
                  }`}
                >
                  <div className="font-bold text-sky-600 dark:text-sky-300">
                    {lang === 'hi' ? 'कौन सा बटन कब चुनें:' : 'When to use which button:'}
                  </div>
                  {lang === 'hi' ? (
                    <ul className="space-y-0.5">
                      <li>• <strong>सही चल रहा है:</strong> सब कुछ बिल्कुल ठीक काम कर रहा है।</li>
                      <li>• <strong>काम नहीं कर रहा:</strong> फ़ीचर टूटा है, एरर आता है, या बिल्कुल नहीं चलता।</li>
                      <li>• <strong>आधा सही चल रहा:</strong> थोड़ा काम करता है, लेकिन कुछ कमी या डिज़ाइन की दिक्कत है।</li>
                      <li>• <strong>टेस्ट नहीं हो सकता:</strong> अभी चेक नहीं कर सकते (जैसे लॉगिन या डेटा नहीं है)।</li>
                    </ul>
                  ) : (
                    <ul className="space-y-0.5">
                      <li>• <strong>Working:</strong> Everything works properly as expected.</li>
                      <li>• <strong>Not Working:</strong> Feature is broken, shows an error, or does not work.</li>
                      <li>• <strong>Half Working:</strong> Works partly, but has a small issue or layout bug.</li>
                      <li>• <strong>Cannot Test:</strong> Cannot check right now (e.g. blocked or missing setup).</li>
                    </ul>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Expanded Body */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2 border-t border-current/10 space-y-3.5">
              {/* Interactive Steps + Expected Result */}
              <div className="grid grid-cols-1 gap-2.5">
                <div
                  className={`rounded-xl p-3 border ${
                    darkMode
                      ? 'bg-slate-800/50 border-slate-700/70'
                      : 'bg-[#FAF9F6] border-slate-200/80'
                  }`}
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider opacity-60 mb-1.5">
                    {t(lang, 'stepsTitle')}
                  </div>
                  <div className="space-y-1">
                    {stepLines.map((line, idx) => {
                      const done = Boolean(checkedSteps[idx]);
                      return (
                        <motion.button
                          key={idx}
                          type="button"
                          whileTap={{ scale: 0.99 }}
                          onClick={() => toggleStep(idx)}
                          className={`w-full text-left flex items-start gap-2 rounded-lg p-1.5 text-xs transition-colors cursor-pointer ${
                            done
                              ? 'opacity-50 line-through'
                              : 'hover:bg-emerald-500/10'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              done
                                ? 'bg-emerald-500 border-emerald-500 text-white'
                                : 'border-slate-400/50'
                            }`}
                          >
                            {done && <Check className="h-3 w-3" />}
                          </span>
                          <span>{line}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className={`rounded-xl p-3 border ${
                    darkMode
                      ? 'bg-emerald-950/30 border-emerald-800/50'
                      : 'bg-emerald-50/70 border-emerald-200/80'
                  }`}
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
                    {t(lang, 'expectedTitle')}
                  </div>
                  <p className="text-xs leading-relaxed">{expectedText}</p>
                </div>
              </div>

              {/* Conditional Reason Box */}
              <AnimatePresence>
                {(needsReason || testCase.reason) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`rounded-xl border p-3 ${
                        darkMode
                          ? 'bg-rose-950/30 border-rose-800/50'
                          : 'bg-rose-50/70 border-rose-200'
                      }`}
                    >
                      <label className="flex items-center gap-1.5 text-xs font-bold text-rose-500 dark:text-rose-400 mb-1.5">
                        <MessageSquareWarning className="h-3.5 w-3.5" />
                        {t(lang, 'reasonTitle')}
                      </label>
                      <textarea
                        rows={2}
                        value={testCase.reason}
                        readOnly={isLocked}
                        onClick={() => {
                          if (isLocked) onRequestUnlock(testCase.id);
                        }}
                        onChange={(e) => guardedUpdate({ reason: e.target.value })}
                        placeholder={t(lang, 'reasonPlaceholder')}
                        className={`w-full rounded-lg border p-2 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/40 ${inputBg}`}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Metadata Row: Checked By & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="flex items-center gap-1 text-[10px] font-semibold opacity-65 mb-1">
                    <User className="h-3 w-3" />
                    {t(lang, 'testedBy')} <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={testCase.testedBy}
                    onChange={(e) => {
                      setSubmitError(null);
                      guardedUpdate({ testedBy: e.target.value });
                    }}
                    className={`w-full rounded-lg border px-2 py-1.5 text-xs ${inputBg}`}
                  >
                    <option value="">
                      {lang === 'hi' ? '-- नाम चुनें --' : '-- Select Name --'}
                    </option>
                    {TESTER_NAMES.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1 text-[10px] font-semibold opacity-65 mb-1">
                    <Calendar className="h-3 w-3" />
                    {t(lang, 'testDate')}
                  </label>
                  <div
                    className={`w-full rounded-lg border px-2.5 py-1.5 text-xs font-mono opacity-80 ${inputBg}`}
                  >
                    {displayDate}
                  </div>
                </div>
              </div>

              {/* Extra Note + Upload Image */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-1 text-[10px] font-semibold opacity-65">
                    <StickyNote className="h-3 w-3" />
                    {t(lang, 'notesTitle')}
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (isLocked) {
                        onRequestUnlock(testCase.id);
                      } else {
                        fileInputRef.current?.click();
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    {lang === 'hi' ? 'फ़ोटो अपलोड करें (Max 2 MB)' : 'Upload Image (Max 2 MB)'}
                  </button>
                </div>

                <AnimatePresence>
                  {imageError && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300"
                    >
                      {imageError}
                    </motion.div>
                  )}
                </AnimatePresence>

                <input
                  type="text"
                  value={testCase.notes}
                  readOnly={isLocked}
                  onClick={() => {
                    if (isLocked) onRequestUnlock(testCase.id);
                  }}
                  onChange={(e) => guardedUpdate({ notes: e.target.value })}
                  placeholder={t(lang, 'notesPlaceholder')}
                  className={`w-full rounded-lg border px-2.5 py-1.5 text-xs ${inputBg}`}
                />

                {testCase.screenshot && (
                  <div className="flex items-center gap-3 mt-1">
                    <div className="relative inline-block">
                      <img
                        src={testCase.screenshot}
                        alt="Uploaded screenshot"
                        onClick={() => setPreviewOpen(true)}
                        className="max-h-36 rounded-xl border border-current/20 object-cover cursor-zoom-in hover:opacity-90 transition-opacity"
                      />
                      <button
                        type="button"
                        onClick={() => guardedUpdate({ screenshot: '' })}
                        title={lang === 'hi' ? 'फ़ोटो हटाएँ' : 'Remove Image'}
                        className="absolute -top-2 -right-2 rounded-full bg-rose-600 text-white p-1 shadow-md hover:bg-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewOpen(true)}
                      className="inline-flex items-center gap-1 rounded-lg border border-current/20 px-2.5 py-1.5 text-[11px] font-bold hover:bg-current/10 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {lang === 'hi' ? 'फ़ोटो देखें' : 'View Image'}
                    </button>
                  </div>
                )}
              </div>

              {/* Validation Error Message */}
              {submitError && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300">
                  {submitError}
                </div>
              )}

              {/* Reset + Save / Submit Buttons */}
              <div className="pt-2 border-t border-current/10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {testCase.status !== 'Not Tested Yet' && (
                    <button
                      type="button"
                      onClick={() => onRequestReset(testCase.id)}
                      className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        darkMode
                          ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {lang === 'hi' ? 'रीसेट करें' : 'Reset / Undo'}
                    </button>
                  )}
                </div>

                <motion.button
                  type="button"
                  disabled={isLocked}
                  whileHover={isLocked ? undefined : { scale: 1.02 }}
                  whileTap={isLocked ? undefined : { scale: 0.96 }}
                  onClick={() => {
                    if (isLocked) return;
                    const missing: string[] = [];
                    if (testCase.status === 'Not Tested Yet') {
                      missing.push(
                        lang === 'hi'
                          ? 'नतीजा (Working / Not Working / Half Working / Cannot Test)'
                          : 'Result (Working / Not Working / Half Working / Cannot Test)'
                      );
                    }
                    const allStepsChecked = stepLines.every((_, idx) => Boolean(checkedSteps[idx]));
                    if (!allStepsChecked) {
                      missing.push(
                        lang === 'hi'
                          ? 'सभी स्टेप्स चेक करें'
                          : 'All "What To Do (Steps)" checkboxes'
                      );
                    }
                    if (!testCase.testedBy.trim()) {
                      missing.push(lang === 'hi' ? 'आपका नाम (Checked By)' : 'Your Name (Checked By)');
                    }
                    if (needsReason && !testCase.reason.trim()) {
                      missing.push(
                        lang === 'hi' ? 'क्या गड़बड़ हुई? (कारण)' : 'What Went Wrong? (Reason)'
                      );
                    }
                    if (missing.length > 0) {
                      setSubmitError(
                        (lang === 'hi' ? 'कृपया यह भरें: ' : 'Please complete: ') +
                          missing.join(', ')
                      );
                      return;
                    }
                    setSubmitError(null);
                    onUpdate(testCase.id, { testDate: displayDate }, testCase.status === 'Working');
                    onLockCard(testCase.id);
                    setJustSaved(true);
                    setTimeout(() => {
                      setJustSaved(false);
                      setExpanded(false);
                    }, 900);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors ${
                    isLocked
                      ? 'bg-slate-500/50 opacity-50 cursor-not-allowed'
                      : justSaved
                      ? 'bg-emerald-500 cursor-pointer'
                      : 'bg-[#1F4D3A] hover:bg-emerald-700 cursor-pointer'
                  }`}
                >
                  {isLocked ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      {lang === 'hi' ? 'सबमिट हो चुका' : 'Submitted'}
                    </>
                  ) : justSaved ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      {lang === 'hi' ? 'सेव हो गया!' : 'Saved!'}
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      {lang === 'hi' ? 'सेव / सबमिट करें' : 'Save / Submit'}
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Zoomable Image Lightbox */}
      <ImageLightbox
        src={previewOpen ? testCase.screenshot ?? null : null}
        alt={testCase.id}
        onClose={() => setPreviewOpen(false)}
      />
    </motion.div>
  );
};
