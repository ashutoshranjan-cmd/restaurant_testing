import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Eye, EyeOff, X } from 'lucide-react';
import { Language } from '../types';

interface UndoPasswordModalProps {
  open: boolean;
  lang: Language;
  darkMode: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const SUPER_PASSWORD = 'Kumarashu@493';

export const UndoPasswordModal: React.FC<UndoPasswordModalProps> = ({
  open,
  lang,
  darkMode,
  onConfirm,
  onCancel,
}) => {
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (open) {
      setPassword('');
      setShowPwd(false);
      setError(false);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === SUPER_PASSWORD) {
      setPassword('');
      setError(false);
      onConfirm();
    } else {
      setError(true);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
        >
          <motion.form
            onSubmit={handleSubmit}
            initial={{ scale: 0.94, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border p-5 shadow-2xl space-y-4 ${
              darkMode
                ? 'bg-slate-900 border-slate-700 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
                  <Lock className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold">
                    {lang === 'hi' ? 'सुपर पासवर्ड दर्ज करें' : 'Enter Super Password'}
                  </h3>
                  <p className="text-[11px] opacity-65">
                    {lang === 'hi'
                      ? 'एडिट, Undo या Reset करने के लिए पासवर्ड ज़रूरी है'
                      : 'Password required to Edit, Undo, or Reset'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onCancel}
                className="rounded-lg p-1 opacity-60 hover:opacity-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(false);
                }}
                placeholder={lang === 'hi' ? 'पासवर्ड लिखें...' : 'Enter password...'}
                className={`w-full rounded-xl border px-3 py-2 pr-9 text-xs sm:text-sm focus:outline-none focus:ring-2 ${
                  error
                    ? 'border-rose-500 focus:ring-rose-500/40'
                    : 'focus:ring-emerald-500/40'
                } ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 cursor-pointer"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {error && (
              <p className="text-xs font-semibold text-rose-500">
                {lang === 'hi'
                  ? 'गलत पासवर्ड! कृपया सही पासवर्ड डालें।'
                  : 'Incorrect password! Please try again.'}
              </p>
            )}

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onCancel}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer ${
                  darkMode
                    ? 'border-slate-700 hover:bg-slate-800'
                    : 'border-slate-200 hover:bg-slate-100'
                }`}
              >
                {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold cursor-pointer"
              >
                {lang === 'hi' ? 'सत्यापित करें' : 'Confirm Undo'}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

