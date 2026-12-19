import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { achievementSystem } from '../../game/systems/AchievementSystem';
import { eventBus } from '../../game/EventBus';

export function InGameHUD({ currentZone, coinCount, nearPrompt, onOpenQuests, onExitGame }) {
  const formatCoins = (count) => {
    return String(count || 0).padStart(3, '0');
  };

  const [questsCount, setQuestsCount] = useState(() => 
    achievementSystem.getUnlockedCount ? achievementSystem.getUnlockedCount() : 0
  );

  useEffect(() => {
    const unbind = eventBus.on('achievement-unlocked', () => {
      if (achievementSystem.getUnlockedCount) {
        setQuestsCount(achievementSystem.getUnlockedCount());
      }
    });
    return () => {
      if (unbind) unbind();
    };
  }, []);

  return (
    <>
    <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 right-2.5 sm:right-3 pointer-events-none z-40 flex items-center justify-between gap-1.5 sm:gap-2 select-none">
      
      {/* Current Zone Badge + Main Menu + Controls Hint */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 flex-wrap min-w-0">
        {onExitGame && (
          <button
            type="button"
            onClick={onExitGame}
            className="bg-[#150a2e]/95 hover:bg-purple-900 border-2 border-purple-400/80 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-xl font-display text-[10px] sm:text-xs text-purple-100 font-bold uppercase tracking-wider cursor-pointer transition whitespace-nowrap"
          >
            ← <span className="hidden sm:inline">Main </span>Menu
          </button>
        )}
        <div className="bg-[#100724]/95 border-2 border-cyan-400/80 px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-xl shadow-xl shadow-cyan-950/60 backdrop-blur-md flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="font-display text-[10px] sm:text-xs text-cyan-300 font-extrabold uppercase tracking-wider truncate max-w-[125px] sm:max-w-none">
            {currentZone || 'Starting Stage'}
          </span>
        </div>
        <div className="hidden md:flex bg-[#100724]/90 border border-purple-500/60 px-3 py-1.5 rounded-xl text-xs font-body font-semibold text-purple-200">
          Move: WASD / Arrows • Jump: Space • Interact: E
        </div>
      </div>

      {/* Right Controls: Quests Progress & Coin Counter */}
      <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto shrink-0">
        {/* Integrated Quests Status Pill */}
        {onOpenQuests && (
          <button
            type="button"
            onClick={onOpenQuests}
            className="bg-[#150a2e]/95 hover:bg-purple-900 border-2 border-purple-500/70 hover:border-yellow-400 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-lg backdrop-blur-md flex items-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
            title="View Quests & Achievements"
          >
            <Sparkles size={13} className="text-yellow-400 shrink-0" />
            <span className="font-display text-[10px] sm:text-xs text-purple-200 hover:text-white font-bold uppercase tracking-wider">
              <span className="hidden xs:inline">QUESTS: </span>{questsCount}/6
            </span>
          </button>
        )}

        {/* Live Coin Counter */}
        <div className="bg-[#1a0e36]/95 border-2 border-yellow-400 px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-xl shadow-xl shadow-yellow-500/20 backdrop-blur-md flex items-center gap-1 sm:gap-2 whitespace-nowrap shrink-0">
          <img 
            src="/assets/sprites/coin.png" 
            alt="Coin" 
            className="w-4 h-4 sm:w-5 sm:h-5 object-contain image-rendering-pixelated animate-bounce shrink-0"
            style={{ imageRendering: 'pixelated' }}
          />
          <span className="font-display text-[11px] sm:text-sm text-yellow-300 font-black tracking-wider">
            × {formatCoins(coinCount)}
          </span>
        </div>
      </div>
    </div>

    {nearPrompt && (
      <div className="hud-near-prompt absolute bottom-24 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-auto max-w-[calc(100vw-2rem)]">
        <button
          type="button"
          onClick={() => eventBus.emit('mobile-interact')}
          className="px-5 py-3 min-h-11 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 border-2 border-white shadow-[0_0_24px_rgba(250,204,21,0.75)] font-display text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <span className="px-2 py-0.5 rounded-md bg-slate-950 text-yellow-300 font-mono text-xs">E</span>
          <span>{nearPrompt.label}</span>
        </button>
      </div>
    )}
    </>
  );
}
