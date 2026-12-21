import React, { useState } from 'react';
import { SonicStageSelector } from './SonicStageSelector';
import { SponsorGalaxy } from './SponsorGalaxy';
import { PacmanScheduleMaze } from './PacmanScheduleMaze';
import { RpgFaqSanctuary } from './RpgFaqSanctuary';
import { VictoryStageClear } from './VictoryStageClear';
import { soundEngine } from '../../game/systems/SoundEngine';
import { eventBus } from '../../game/EventBus';
import { Sparkles, Coins } from 'lucide-react';

export function ArcadeAdventureModal({
  initialStage = 1,
  initialView = 'world-map',
  isInGame = false,
  isEventOpen = false,
  onClose,
  onMainMenu,
  onSelectEvent,
  onOpenFullDirectory
}) {
  // view: 'world-map' | 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4' | 'stage-5'
  const [currentView, setCurrentView] = useState(initialView || 'world-map');
  const [selectedMapStage, setSelectedMapStage] = useState(initialStage || 1);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [soundMuted, setSoundMuted] = useState(soundEngine.muted);

  React.useEffect(() => {
    eventBus.emit('game-paused', true);
    return () => {
      eventBus.emit('game-paused', false);
    };
  }, []);

  React.useEffect(() => {
    if (initialStage) setSelectedMapStage(initialStage);
  }, [initialStage]);

  const handleToggleCrt = () => {
    soundEngine.playBlip();
    setCrtEnabled(prev => !prev);
  };

  const handleToggleSound = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    soundEngine.setMuted(next);
  };

  const enterStageFromMap = () => {
    if (selectedMapStage === 0) {
      soundEngine.playBlip();
      if (onMainMenu) onMainMenu();
      else if (onClose) onClose();
      return;
    }
    soundEngine.playJump();
    setCurrentView(`stage-${selectedMapStage}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 select-none animate-in fade-in duration-200 p-1 sm:p-3">
      
      {/* AUTHENTIC RETRO ARCADE CABINET HOUSING */}
      <div className="relative w-full max-w-6xl h-[98dvh] flex flex-col bg-[#05020c] border-4 border-[#2e2640] rounded-3xl shadow-2xl overflow-hidden">
        
        {/* 1. TOP ILLUMINATED ARCADE CABINET MARQUEE */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2 bg-linear-to-r from-[#18092e] via-[#2d1252] to-[#18092e] border-b-[3px] border-[#fbbf24] shadow-lg">
          
          {/* Left Speaker Grill & Chaser LEDs */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="hidden sm:flex flex-col gap-0.5">
              <span className="w-8 h-1 bg-gray-600 rounded" />
              <span className="w-8 h-1 bg-gray-600 rounded" />
            </div>
          </div>

          {/* Center Glowing Neon Marquee Title */}
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-yellow-400 animate-spin" />
            <span className="font-['Press_Start_2P'] text-[10px] sm:text-xs text-yellow-300 tracking-wider drop-shadow-[0_0_12px_#facc15]">
              ★ REVERIE 2K27 ARCADE UNIVERSE ★
            </span>
            <Sparkles size={16} className="text-yellow-400 animate-spin" />
          </div>

          {/* Right Coin Counter & Navigation Buttons */}
          <div className="flex items-center gap-2">
            {onMainMenu && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlip();
                  onMainMenu();
                }}
                className="px-2.5 py-1.5 rounded-lg bg-purple-950 hover:bg-purple-800 border border-purple-400/70 text-purple-100 font-display font-bold text-xs cursor-pointer"
              >
                Main Menu
              </button>
            )}

            {onClose && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlip();
                  onClose();
                }}
                className="px-2.5 py-1.5 rounded-lg bg-red-950 border border-red-500 text-red-200 hover:bg-red-900 font-display font-bold text-xs cursor-pointer shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                title={isInGame ? 'Back to Game Arena' : 'Close Arcade'}
              >
                {isInGame ? '← Back to Arena' : '✕ Exit'}
              </button>
            )}
          </div>
        </div>

        {/* 2. CRT SCANLINE EFFECT (TOGGLEABLE) */}
        {crtEnabled && (
          <div className="absolute inset-0 z-50 pointer-events-none opacity-25 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.7)_50%)] bg-size-[100%_4px]" />
        )}

        {/* 3. MAIN ARCADE MONITOR DISPLAY */}
        <div className="relative flex-1 min-h-0 overflow-hidden flex flex-col">
          
          {/* VIEW 1: SONIC FLOATING ISLANDS WORLD STAGE SELECTOR */}
          {currentView === 'world-map' && (
            <SonicStageSelector
              currentStage={selectedMapStage}
              onSelectStage={(stg) => setSelectedMapStage(stg)}
              crtEnabled={crtEnabled}
              onToggleCrt={handleToggleCrt}
              soundMuted={soundMuted}
              onToggleSound={handleToggleSound}
              onEnterActiveStage={enterStageFromMap}
              onMainMenu={onMainMenu}
              onClose={onClose}
            />
          )}

          {/* VIEW 2: STAGE 1 — PAC-MAN 18-EVENT SCHEDULE & EVENTS MAZE (Replaced 7 cards with Pac-Man on tracks!) */}
          {currentView === 'stage-1' && (
            <PacmanScheduleMaze
              onAdvanceStage={() => setCurrentView('stage-2')}
              onClose={() => setCurrentView('world-map')}
              onBackToMap={() => setCurrentView('world-map')}
              onSelectEvent={onSelectEvent}
              onOpenFullDirectory={onOpenFullDirectory}
              isSuspended={isEventOpen}
            />
          )}

          {/* VIEW 3: STAGE 2 — SPONSOR GALAXY (PLAYABLE SPACE SHOOTER) */}
          {currentView === 'stage-2' && (
            <SponsorGalaxy
              onAdvanceStage={() => setCurrentView('stage-3')}
              onClose={() => setCurrentView('world-map')}
              onBackToMap={() => setCurrentView('world-map')}
            />
          )}

          {/* VIEW 4: STAGE 3 — RPG FAQ SAGE SANCTUARY (Clicking FAQs actually opens FAQs!) */}
          {currentView === 'stage-3' && (
            <RpgFaqSanctuary
              onAdvanceStage={() => setCurrentView('stage-4')}
              onClose={() => setCurrentView('world-map')}
              onBackToMap={() => setCurrentView('world-map')}
            />
          )}

          {/* VIEW 5: STAGE 4 — STAGES CLEARED! FLAGPOLE & CASTLE VICTORY CELEBRATION */}
          {currentView === 'stage-4' && (
            <VictoryStageClear
              onRestartQuest={() => setCurrentView('world-map')}
              onEnterWorld={onClose}
              onOpenDirectory={onOpenFullDirectory}
              onClose={onClose}
              onBackToMap={() => setCurrentView('world-map')}
            />
          )}
        </div>
      </div>
    </div>
  );
}
