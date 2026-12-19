import React, { useState, useEffect, useCallback } from 'react';
import { X, Image as ImageIcon, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { pastGlimpses } from '../../data/gallery';
import { soundEngine } from '../../game/systems/SoundEngine';

export function GalleryModal({ onClose }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openLightbox = (idx) => {
    soundEngine.playBlip();
    setSelectedIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback((e) => {
    e?.stopPropagation();
    soundEngine.playBlip();
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + pastGlimpses.length) % pastGlimpses.length));
  }, []);

  const showNext = useCallback((e) => {
    e?.stopPropagation();
    soundEngine.playBlip();
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % pastGlimpses.length));
  }, []);

  // Layered Escape + Arrow navigation when Lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const selectedPhoto = selectedIndex !== null ? pastGlimpses[selectedIndex] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery (Glimpses)"
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] max-h-[90dvh] flex flex-col bg-[#0d0720] border-2 border-cyan-400 rounded-2xl shadow-2xl shadow-cyan-500/20 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-purple-900/60 bg-[#160b33]">
          <div className="flex items-center gap-3">
            <ImageIcon size={24} className="text-cyan-400 shrink-0" />
            <div>
              <h2 className="font-display text-lg sm:text-2xl text-cyan-300 font-black tracking-wider uppercase">
                Gallery (Past Glimpses)
              </h2>
              <p className="font-body text-xs sm:text-sm text-purple-200 font-semibold mt-0.5">
                REVERIE Archives • Click any photo, then use ← / → arrow keys to navigate
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="min-w-11 min-h-11 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-rose-900 text-slate-200 hover:text-white transition-colors cursor-pointer"
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>
        </div>

        {/* Photo Grid */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {pastGlimpses.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group relative aspect-square bg-[#140b2e] rounded-xl overflow-hidden border-2 border-purple-800/60 hover:border-cyan-400 focus-visible:border-yellow-400 cursor-pointer transition-all shadow-lg text-left"
                aria-label={`View ${photo.title}`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/50 to-transparent p-2.5 flex items-center justify-between">
                  <span className="font-display text-xs text-cyan-200 font-bold truncate">
                    {photo.title}
                  </span>
                  <ZoomIn size={14} className="text-white shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-purple-900/60 bg-[#140a2c] flex justify-end">
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="px-5 py-2.5 min-h-11 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-display text-xs font-bold tracking-wider uppercase cursor-pointer"
          >
            Close Gallery
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
          >
            <div className="w-full flex items-center justify-between mb-3">
              <span className="font-display text-xs sm:text-sm text-cyan-300 font-bold">
                {selectedIndex + 1} / {pastGlimpses.length} — {selectedPhoto.title}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                className="min-w-11 min-h-11 flex items-center justify-center bg-slate-800 text-white rounded-xl hover:bg-rose-900 transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative w-full h-[68vh] sm:h-[72vh] flex items-center justify-center px-14 sm:px-16">
              <button
                type="button"
                onClick={showPrev}
                className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 min-w-11 min-h-11 flex items-center justify-center rounded-xl bg-slate-900/95 hover:bg-purple-800 border border-purple-500/70 text-white cursor-pointer shadow-lg"
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>

              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-full max-w-full w-auto h-auto object-contain rounded-2xl border-2 border-cyan-400 shadow-2xl shadow-cyan-500/30"
              />

              <button
                type="button"
                onClick={showNext}
                className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 min-w-11 min-h-11 flex items-center justify-center rounded-xl bg-slate-900/95 hover:bg-purple-800 border border-purple-500/70 text-white cursor-pointer shadow-lg"
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <p className="mt-3 font-body text-xs sm:text-sm text-slate-300 text-center">
              Use <span className="font-mono px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300">←</span> / <span className="font-mono px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300">→</span> arrow keys to navigate • <span className="font-mono px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300">Esc</span> to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
