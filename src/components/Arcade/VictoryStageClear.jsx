import React, { useEffect } from 'react';
import { soundEngine } from '../../game/systems/SoundEngine';
import { eventsData } from '../../data/events';
import { Calendar, MapPin, Compass, Gamepad2, RotateCcw, Mail, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export function VictoryStageClear({ onRestartQuest, onEnterWorld, onOpenDirectory, onClose, onBackToMap }) {
  useEffect(() => {
    soundEngine.playFanfare();
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      try {
        confetti({
          particleCount: 90,
          spread: 95,
          origin: { y: 0.35 },
          colors: ['#ec4899', '#fbbf24', '#06b6d4', '#a855f7']
        });
      } catch {}
    }
  }, []);

  const flagshipCount = eventsData.filter((e) => e.category === 'flagship').length;
  const techCount = eventsData.filter((e) => e.category === 'technical').length;
  const culturalCount = eventsData.filter((e) => e.category === 'cultural').length;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6 text-white select-none overflow-y-auto gap-4"
      style={{ background: 'radial-gradient(ellipse at top, #250c4a 0%, #100622 55%, #05020c 100%)' }}
    >
      {/* TOP BAR */}
      <div className="flex items-center justify-between w-full max-w-5xl mx-auto shrink-0">
        <div>
          {onBackToMap && (
            <button
              type="button"
              onClick={onBackToMap}
              className="px-3 py-2 min-h-9.5 rounded-xl bg-purple-950/90 border border-purple-400 text-yellow-300 font-display text-xs font-black cursor-pointer hover:bg-purple-900"
            >
              ← STAGE MAP
            </button>
          )}
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-400/70 text-emerald-300 font-display text-xs font-black uppercase tracking-wider">
          Stage 4 • Finale &amp; Next Steps
        </span>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="min-w-9.5 min-h-9.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-display text-xs font-black cursor-pointer"
            aria-label="Close"
          >
            ✕
          </button>
        ) : (
          <div className="w-10" />
        )}
      </div>

      {/* HEADER */}
      <div className="text-center space-y-2 max-w-3xl mx-auto shrink-0">
        <div className="inline-flex items-center gap-2 text-yellow-300 font-display text-xs font-black uppercase tracking-widest">
          <Sparkles size={15} />
          <span>ARCADE TOUR COMPLETE</span>
          <Sparkles size={15} />
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-yellow-300 via-pink-400 to-cyan-300 tracking-wide uppercase">
          Ready for REVERIE 2K27
        </h1>
        <p className="font-body text-sm sm:text-base text-slate-200 leading-relaxed">
          You&apos;ve reached the final stage! Jump straight into the 18-event directory, explore the interactive Pixelverse campus, or replay any arcade stage.
        </p>
      </div>

      {/* MAIN TWO-PANEL SUMMARY & ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 max-w-5xl mx-auto w-full items-stretch my-auto">
        {/* Left: Festival Snapshot */}
        <div className="md:col-span-5 p-5 rounded-2xl bg-[#140b2a]/95 border-2 border-cyan-400/70 shadow-[0_0_25px_rgba(6,182,212,0.25)] flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-display text-sm font-black text-cyan-300 uppercase tracking-wider pb-2 border-b border-purple-800/70">
              Festival Snapshot
            </h2>

            <div className="mt-4 space-y-3 font-body text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <Calendar size={16} className="text-yellow-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Feb 18–21, 2027 (4 Days)</div>
                  <div className="text-xs text-slate-300">Thursday to Sunday</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">IIIT Kota Permanent Campus</div>
                  <div className="text-xs text-slate-300">Ranpur, Kota, Rajasthan — 325003</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">iiitkotareverie@gmail.com</div>
                  <div className="text-xs text-slate-300">Official Secretariat &amp; Inquiries</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-purple-800/70 text-center">
            <div className="p-2.5 rounded-xl bg-[#0b051a] border border-purple-700/60">
              <div className="font-display text-lg font-black text-purple-300">{flagshipCount}</div>
              <div className="font-body text-xs text-slate-300">Flagship</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0b051a] border border-cyan-700/60">
              <div className="font-display text-lg font-black text-cyan-300">{techCount}</div>
              <div className="font-body text-xs text-slate-300">Technical</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0b051a] border border-pink-700/60">
              <div className="font-display text-lg font-black text-pink-300">{culturalCount}</div>
              <div className="font-body text-xs text-slate-300">Cultural</div>
            </div>
          </div>
        </div>

        {/* Right: Clear Next-Step Actions */}
        <div className="md:col-span-7 p-5 rounded-2xl bg-[#140b2a]/95 border-2 border-purple-500/70 shadow-[0_0_25px_rgba(168,85,247,0.25)] flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-display text-sm font-black text-yellow-300 uppercase tracking-wider pb-2 border-b border-purple-800/70">
              Choose Your Next Step
            </h2>
            <p className="font-body text-sm text-slate-300 mt-3">
              Registrations are marked <strong className="text-amber-300">Registration Opening Soon</strong>. Browse event rules, formats, and coordinators below:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlip();
                onOpenDirectory?.();
              }}
              className="p-4 rounded-2xl bg-linear-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white border border-pink-300/60 flex items-center gap-3 text-left cursor-pointer transition shadow-lg"
            >
              <Compass size={22} className="shrink-0" />
              <div>
                <div className="font-display text-sm font-black uppercase">Explore {eventsData.length} Events</div>
                <div className="font-body text-xs text-pink-100">View rules, venues &amp; details</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playBlip();
                onEnterWorld?.();
              }}
              className="p-4 rounded-2xl bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white border border-cyan-300/60 flex items-center gap-3 text-left cursor-pointer transition shadow-lg"
            >
              <Gamepad2 size={22} className="shrink-0" />
              <div>
                <div className="font-display text-sm font-black uppercase">Play Pixelverse</div>
                <div className="font-body text-xs text-cyan-100">Roam the 2D campus stages</div>
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-purple-800/70">
            {onRestartQuest && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlip();
                  onRestartQuest();
                }}
                className="px-4 py-2.5 min-h-10.5 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-500/70 text-purple-100 font-display text-xs font-bold uppercase flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>Replay Arcade Stages</span>
              </button>
            )}

            {onClose && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlip();
                  onClose();
                }}
                className="px-5 py-2.5 min-h-10.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display text-xs font-black uppercase cursor-pointer ml-auto"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
