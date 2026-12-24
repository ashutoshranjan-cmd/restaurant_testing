import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Snowflake } from 'lucide-react';
import { Language } from '../types';

interface FestiveBannerProps {
  lang: Language;
  darkMode: boolean;
}

const SNOWFLAKES = [
  { left: '4%', delay: 0, dur: 6.0, size: 11 },
  { left: '12%', delay: 1.4, dur: 7.2, size: 9 },
  { left: '22%', delay: 0.6, dur: 5.5, size: 13 },
  { left: '34%', delay: 2.1, dur: 6.8, size: 10 },
  { left: '47%', delay: 0.9, dur: 6.1, size: 12 },
  { left: '59%', delay: 1.8, dur: 7.0, size: 9 },
  { left: '71%', delay: 0.4, dur: 5.7, size: 13 },
  { left: '83%', delay: 1.5, dur: 6.5, size: 11 },
  { left: '94%', delay: 0.2, dur: 6.2, size: 10 },
];

const STARS = [
  { left: '8%', top: '18%', delay: 0.1 },
  { left: '19%', top: '65%', delay: 0.7 },
  { left: '31%', top: '22%', delay: 1.3 },
  { left: '44%', top: '14%', delay: 0.4 },
  { left: '57%', top: '28%', delay: 1.1 },
  { left: '68%', top: '16%', delay: 0.8 },
  { left: '79%', top: '34%', delay: 1.6 },
  { left: '91%', top: '20%', delay: 0.3 },
];

export const FestiveBanner: React.FC<FestiveBannerProps> = ({ lang }) => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const fireHolidayConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 85,
      origin: { y: 0.25 },
      colors: ['#ef4444', '#10b981', '#fbbf24', '#ffffff', '#38bdf8'],
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#071a17] via-[#0f172a] to-[#2a0a18] text-white shadow-xl shadow-black/25"
      >
        {/* Aurora Borealis Ambient Glows */}
        <motion.div
          animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-20 left-1/4 h-56 w-96 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.55, 0.3], scale: [1.05, 1, 1.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-16 right-1/4 h-52 w-80 rounded-full bg-rose-500/20 blur-3xl"
        />

        {/* Twinkling Stars */}
        <div className="pointer-events-none absolute inset-0">
          {STARS.map((s, idx) => (
            <motion.span
              key={idx}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: s.delay }}
              style={{ left: s.left, top: s.top }}
              className="absolute h-1 w-1 rounded-full bg-amber-200 shadow-[0_0_6px_#fde68a]"
            />
          ))}
        </div>

        {/* Soft Falling Snowflakes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {SNOWFLAKES.map((flake, i) => (
            <motion.div
              key={i}
              initial={{ y: -20, opacity: 0 }}
              animate={{
                y: [-15, 150],
                x: [0, i % 2 === 0 ? 14 : -14, 0],
                opacity: [0, 0.7, 0],
                rotate: [0, 180],
              }}
              transition={{
                duration: flake.dur,
                repeat: Infinity,
                delay: flake.delay,
                ease: 'linear',
              }}
              style={{ left: flake.left }}
              className="absolute top-0 text-sky-100/60"
            >
              <Snowflake style={{ width: flake.size, height: flake.size }} />
            </motion.div>
          ))}
        </div>

        {/* Bottom Snowy Pine Silhouette */}
        <svg
          className="pointer-events-none absolute bottom-0 right-0 h-16 w-72 opacity-25"
          viewBox="0 0 320 64"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0 64 Q80 42 170 54 T320 48 L320 64 Z" fill="#ffffff" />
          <polygon points="245,52 258,20 271,52" fill="#10b981" />
          <polygon points="268,52 283,12 298,52" fill="#059669" />
          <polygon points="292,50 304,24 316,50" fill="#10b981" />
        </svg>

        {/* Main Content Grid (Clean Left Text + Dedicated Right Sky Stage) */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 px-5 py-4 sm:px-7 sm:py-5">
          {/* Left: Modern Editorial Greeting */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-200">
                {lang === 'hi' ? 'उत्सव शुभकामनाएँ • 2026–2027' : "Season's Greetings • 2026–2027"}
              </span>
              <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200">
                BuyyBox QA & Tech Team
              </span>
            </div>

            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-white to-emerald-200 bg-clip-text text-transparent">
              {lang === 'hi'
                ? 'मैरी क्रिसमस और नव वर्ष 2027 की हार्दिक शुभकामनाएँ!'
                : 'Merry Christmas & Happy New Year 2027!'}
            </h2>

            <p className="text-xs sm:text-sm text-slate-200/85 max-w-2xl leading-relaxed">
              {lang === 'hi'
                ? 'पूरी BuyyBox टीम को खुशहाल छुट्टियों, शानदार लॉन्च और बग-फ्री नए साल की शुभकामनाएँ!'
                : 'Wishing the entire BuyyBox team joyful holidays, seamless launches, and a bug-free year ahead.'}
            </p>
          </div>

          {/* Right: Dedicated Sky Lane for Santa & Reindeer Sleigh + Celebrate Button */}
          <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-3">
            <div className="relative h-14 flex-1 max-w-xs overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              {/* Crescent Moon */}
              <div className="absolute right-3 top-2 h-5 w-5 rounded-full bg-amber-200/90 shadow-[0_0_12px_#fde68a]">
                <div className="absolute -right-1 -top-0.5 h-4 w-4 rounded-full bg-[#13182b]" />
              </div>

              {/* Gliding Santa & Reindeer Sleigh */}
              <motion.div
                animate={{ x: ['-30%', '115%'], y: [2, -4, 1, -3, 2] }}
                transition={{
                  x: { duration: 10, repeat: Infinity, ease: 'linear' },
                  y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="absolute bottom-1.5 left-0"
                aria-hidden="true"
              >
                <svg
                  width="136"
                  height="36"
                  viewBox="0 0 180 46"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Reindeer 1 (Rudolph) */}
                  <g transform="translate(118, 6)">
                    <ellipse cx="20" cy="20" rx="11" ry="6" fill="#D97706" />
                    <circle cx="31" cy="13" r="4.5" fill="#D97706" />
                    <circle cx="36" cy="12" r="2.2" fill="#EF4444" />
                    <path d="M29 9 L26 2 M29 9 L32 2 M27 5 L24 4 M31 5 L34 4" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M13 25 L10 34 M17 25 L18 34 M24 25 L26 34 M27 25 L31 33" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
                  </g>
                  {/* Reindeer 2 */}
                  <g transform="translate(76, 8)">
                    <ellipse cx="18" cy="19" rx="10" ry="5.5" fill="#B45309" />
                    <circle cx="28" cy="12" r="4" fill="#B45309" />
                    <path d="M26 8 L24 2 M26 8 L29 2" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M12 24 L9 32 M16 24 L17 32 M22 24 L24 32 M25 24 L29 31" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
                  </g>
                  {/* Reins */}
                  <path d="M56 24 Q90 22 148 18" stroke="#FCD34D" strokeWidth="1.2" strokeDasharray="3 2" />
                  {/* Sleigh */}
                  <path d="M10 32 Q32 36 58 30 L52 20 L18 22 Z" fill="#EF4444" />
                  <path d="M6 36 Q34 40 62 34" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="24" cy="19" r="5" fill="#10B981" />
                  {/* Santa */}
                  <circle cx="38" cy="17" r="6" fill="#DC2626" />
                  <circle cx="38" cy="10" r="4.5" fill="#FDE68A" />
                  <path d="M33 9 Q38 1 44 9 Z" fill="#EF4444" />
                  <circle cx="44" cy="5" r="1.8" fill="#FFFFFF" />
                </svg>
              </motion.div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={fireHolidayConfetti}
              className="shrink-0 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-md shadow-rose-500/20 hover:brightness-110 cursor-pointer"
            >
              {lang === 'hi' ? '🎉 जश्न मनाएँ' : '🎉 Celebrate'}
            </motion.button>

            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Close festive banner"
              className="shrink-0 rounded-xl p-2 text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
