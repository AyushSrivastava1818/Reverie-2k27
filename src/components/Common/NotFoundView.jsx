import React from 'react';
import { Home, Compass, AlertCircle } from 'lucide-react';

export function NotFoundView({ path, onGoHome, onExploreEvents }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070312]/98 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-3xl bg-[#120826] border-2 border-purple-500/70 p-6 sm:p-8 text-center shadow-2xl space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-purple-950 border border-purple-400/60 flex items-center justify-center text-yellow-400">
          <AlertCircle size={28} />
        </div>
        <div className="font-pixel text-3xl sm:text-4xl text-yellow-400">404</div>
        <h1 className="font-display text-xl sm:text-2xl font-black text-white uppercase tracking-wider">
          Track Not Found
        </h1>
        <p className="font-body text-sm sm:text-base text-slate-300">
          The page <code className="px-2 py-0.5 rounded bg-black/50 text-cyan-300">{path}</code> does not exist in REVERIE 2K27.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onGoHome}
            className="px-5 py-3 min-h-[44px] rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-display text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer"
          >
            <Home size={16} />
            <span>Back to Home</span>
          </button>
          <button
            type="button"
            onClick={onExploreEvents}
            className="px-5 py-3 min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer"
          >
            <Compass size={16} />
            <span>Explore Events</span>
          </button>
        </div>
      </div>
    </div>
  );
}
