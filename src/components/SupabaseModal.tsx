import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Database, CheckCircle2, Copy, Check, CloudUpload } from 'lucide-react';
import { Language } from '../types';
import { t } from '../i18n';
import { isSupabaseConfigured } from '../lib/supabase';

interface SupabaseModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  darkMode: boolean;
  onSyncLocalToCloud: () => Promise<void>;
  isSyncing: boolean;
}

const ENV_SNIPPET = `VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key`;

export const SupabaseModal: React.FC<SupabaseModalProps> = ({
  open,
  onClose,
  lang,
  darkMode,
  onSyncLocalToCloud,
  isSyncing,
}) => {
  const [copied, setCopied] = useState(false);

  const copyEnv = () => {
    navigator.clipboard.writeText(ENV_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl border p-6 shadow-2xl space-y-4 ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Database className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold">
                    {t(lang, 'supabaseModalTitle')}
                  </h3>
                  <p className="text-xs opacity-70">
                    {isSupabaseConfigured ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t(lang, 'cloudSynced')}
                      </span>
                    ) : (
                      t(lang, 'localMode')
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 opacity-60 hover:opacity-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isSupabaseConfigured ? (
              <div className="space-y-3">
                <p className="text-xs sm:text-sm leading-relaxed opacity-80">
                  {lang === 'hi'
                    ? 'आपका टेस्टिंग डेटा ऑनलाइन Supabase से जुड़ा हुआ है और पूरी टीम के लिए लाइव अपडेट होता है।'
                    : 'Your testing sheet is connected to Supabase and syncing live for your whole team.'}
                </p>
                <button
                  type="button"
                  disabled={isSyncing}
                  onClick={onSyncLocalToCloud}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F4D3A] text-white py-2.5 px-4 text-xs font-bold hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  <CloudUpload className="h-4 w-4" />
                  {isSyncing ? 'Syncing...' : t(lang, 'seedCloudBtn')}
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs sm:text-sm leading-relaxed opacity-80">
                  {t(lang, 'supabaseModalDesc')}
                </p>

                <div className="space-y-2 text-xs">
                  <div className="font-bold">
                    {lang === 'hi' ? 'सेटअप के 3 आसान चरण:' : '3 Quick Steps Before Hosting:'}
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 opacity-85">
                    <li>
                      {lang === 'hi'
                        ? 'Supabase प्रोजेक्ट बनाएँ और SQL Editor में supabase_schema.sql चलाएँ।'
                        : 'Create a Supabase project and run supabase_schema.sql in SQL Editor.'}
                    </li>
                    <li>
                      {lang === 'hi'
                        ? 'अपनी होस्टिंग (Vercel / Netlify) या .env में नीचे दिए गए वेरिएबल जोड़ें:'
                        : 'Add these environment variables in .env or your hosting dashboard:'}
                    </li>
                  </ol>

                  <div className="relative rounded-xl bg-slate-950 text-emerald-300 p-3 font-mono text-[11px] overflow-x-auto">
                    <pre>{ENV_SNIPPET}</pre>
                    <button
                      type="button"
                      onClick={copyEnv}
                      className="absolute right-2 top-2 rounded-lg bg-white/10 hover:bg-white/20 px-2 py-1 text-[10px] text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <ol start={3} className="list-decimal list-inside space-y-1 opacity-85">
                    <li>
                      {lang === 'hi'
                        ? 'वेबसाइट खोलें — सभी 100 टेस्ट केस अपने आप Supabase में सिंक हो जाएँगे!'
                        : 'Open the hosted site — all 100 test cases auto-seed and sync in real time!'}
                    </li>
                  </ol>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

