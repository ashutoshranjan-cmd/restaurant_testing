import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCw, RefreshCcw, X } from 'lucide-react';

interface ImageLightboxProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  src,
  alt = 'Screenshot preview',
  onClose,
}) => {
  const [zoom, setZoom] = useState(1.2);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (!src) return;
    setZoom(1.2);
    setRotation(0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)));
      else if (e.key === '-') setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [src, onClose]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoom((z) => Math.min(4, Math.max(0.5, +(z + delta).toFixed(2))));
  };

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onWheel={handleWheel}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          {/* Top Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-4 flex items-center gap-2 rounded-2xl bg-slate-900/95 border border-white/15 px-3 py-2 text-xs font-bold text-white shadow-xl"
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}
              title="Zoom Out"
              className="rounded-lg p-1.5 hover:bg-white/10 cursor-pointer"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="font-mono min-w-[48px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)))}
              title="Zoom In"
              className="rounded-lg p-1.5 hover:bg-white/10 cursor-pointer"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <div className="h-4 w-px bg-white/15 mx-1" />
            <button
              type="button"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              title="Rotate"
              className="rounded-lg p-1.5 hover:bg-white/10 cursor-pointer"
            >
              <RotateCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1.2);
                setRotation(0);
              }}
              title="Reset View"
              className="rounded-lg p-1.5 hover:bg-white/10 cursor-pointer"
            >
              <RefreshCcw className="h-4 w-4" />
            </button>
            <div className="h-4 w-px bg-white/15 mx-1" />
            <button
              type="button"
              onClick={onClose}
              title="Close (Esc)"
              className="rounded-lg bg-rose-600 hover:bg-rose-700 p-1.5 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Zoomable Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex-1 w-full flex items-center justify-center overflow-auto"
          >
            <motion.img
              src={src}
              alt={alt}
              animate={{ scale: zoom, rotate: rotation }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="max-h-[75vh] max-w-[85vw] rounded-2xl object-contain shadow-2xl select-none"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

