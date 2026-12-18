import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Sparkles, Menu, Compass } from 'lucide-react';
import { eventBus } from '../../game/EventBus';
import { soundEngine } from '../../game/systems/SoundEngine';

export function MobileControls({ onOpenDirectory, onOpenMap, isPipeNear, isEventNear, isNpcNear }) {
  const [leftActive, setLeftActive] = useState(false);
  const [rightActive, setRightActive] = useState(false);
  const [jumpActive, setJumpActive] = useState(false);

  useEffect(() => {
    const resetAll = () => {
      setLeftActive(false);
      setRightActive(false);
      setJumpActive(false);
      eventBus.emit('mobile-input', { left: false, right: false, jump: false });
    };
    const unbindPause = eventBus.on('game-paused', (paused) => {
      if (paused) resetAll();
    });
    window.addEventListener('blur', resetAll);
    return () => {
      unbindPause?.();
      window.removeEventListener('blur', resetAll);
    };
  }, []);

  const handleLeftDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setLeftActive(true);
    eventBus.emit('mobile-input', { left: true });
  };

  const handleLeftUp = (e) => {
    e.preventDefault();
    setLeftActive(false);
    eventBus.emit('mobile-input', { left: false });
  };

  const handleRightDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setRightActive(true);
    eventBus.emit('mobile-input', { right: true });
  };

  const handleRightUp = (e) => {
    e.preventDefault();
    setRightActive(false);
    eventBus.emit('mobile-input', { right: false });
  };

  const handleJumpDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setJumpActive(true);
    eventBus.emit('mobile-input', { jump: true });
  };

  const handleJumpUp = (e) => {
    e.preventDefault();
    setJumpActive(false);
    eventBus.emit('mobile-input', { jump: false });
  };

  const handleInteract = (e) => {
    e.preventDefault();
    soundEngine.playBlip();
    eventBus.emit('mobile-interact');
  };

  return (
    // Shown on narrow screens AND touch phones in landscape (coarse pointer up to 1024px)
    <div className="mobile-controls-bar absolute inset-x-0 bottom-0 z-40 px-2.5 pt-2 pb-[calc(0.85rem+env(safe-area-inset-bottom,0px))] pointer-events-none select-none items-end justify-between gap-1.5">
      {/* LEFT CLUSTER: D-Pad Directional Controls */}
      <div className="flex items-center gap-1.5 pointer-events-auto shrink-0">
        <button
          type="button"
          onPointerDown={handleLeftDown}
          onPointerUp={handleLeftUp}
          onPointerCancel={handleLeftUp}
          onLostPointerCapture={handleLeftUp}
          style={{ touchAction: 'none' }}
          className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all ${
            leftActive 
              ? 'bg-purple-600 border-pink-400 translate-y-1 shadow-inner' 
              : 'bg-[#181133]/90 border-purple-500/60 shadow-lg shadow-purple-900/40 backdrop-blur-sm'
          }`}
          aria-label="Move Left"
        >
          <ArrowLeft size={22} className="text-purple-200" />
        </button>

        <button
          type="button"
          onPointerDown={handleRightDown}
          onPointerUp={handleRightUp}
          onPointerCancel={handleRightUp}
          onLostPointerCapture={handleRightUp}
          style={{ touchAction: 'none' }}
          className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all ${
            rightActive 
              ? 'bg-purple-600 border-pink-400 translate-y-1 shadow-inner' 
              : 'bg-[#181133]/90 border-purple-500/60 shadow-lg shadow-purple-900/40 backdrop-blur-sm'
          }`}
          aria-label="Move Right"
        >
          <ArrowRight size={22} className="text-purple-200" />
        </button>
      </div>

      {/* CENTER CLUSTER: Compact Quick Mobile Directory & Map (hidden on short landscape to avoid overlap) */}
      <div className="mobile-controls-center flex flex-col sm:flex-row items-center gap-1 pointer-events-auto min-w-0 shrink">
        <button
          type="button"
          onClick={onOpenDirectory}
          className="w-full min-h-7 px-2.5 py-1 bg-purple-950/90 border border-purple-400/50 rounded-lg text-purple-200 text-[10px] font-display font-bold flex items-center justify-center gap-1 shadow-md backdrop-blur-sm"
        >
          <Menu size={11} className="text-pink-400 shrink-0" />
          <span>EVENTS</span>
        </button>
        <button
          type="button"
          onClick={onOpenMap}
          className="w-full min-h-7 px-2.5 py-1 bg-indigo-950/90 border border-indigo-400/50 rounded-lg text-indigo-200 text-[10px] font-display font-bold flex items-center justify-center gap-1 shadow-md backdrop-blur-sm"
        >
          <Compass size={11} className="text-yellow-400 shrink-0" />
          <span>MAP</span>
        </button>
      </div>

      {/* RIGHT CLUSTER: Action Buttons (Jump & Interact) */}
      <div className="flex items-center gap-1.5 pointer-events-auto shrink-0">
        {/* INTERACT / ENTER PIPE BUTTON */}
        <button
          type="button"
          onPointerDown={handleInteract}
          style={{ touchAction: 'none' }}
          className={`w-12 h-12 rounded-2xl border-2 flex flex-col items-center justify-center transition-all backdrop-blur-sm ${
            isPipeNear || isEventNear || isNpcNear
              ? 'bg-amber-500 border-yellow-300 animate-pulse shadow-lg shadow-amber-500/50'
              : 'bg-[#181133]/90 border-amber-500/40 shadow-lg shadow-purple-900/40'
          }`}
          aria-label="Interact"
        >
          <Sparkles size={16} className={isPipeNear || isEventNear || isNpcNear ? 'text-slate-900' : 'text-amber-300'} />
          <span className={`font-display text-[9px] font-black leading-none mt-0.5 ${isPipeNear || isEventNear || isNpcNear ? 'text-slate-900' : 'text-amber-200'}`}>
            {isPipeNear ? 'ENTER' : isNpcNear ? 'TALK' : 'ACT'}
          </span>
        </button>

        {/* JUMP BUTTON */}
        <button
          type="button"
          onPointerDown={handleJumpDown}
          onPointerUp={handleJumpUp}
          onPointerCancel={handleJumpUp}
          onLostPointerCapture={handleJumpUp}
          style={{ touchAction: 'none' }}
          className={`w-13 h-13 rounded-2xl border-2 flex flex-col items-center justify-center transition-all backdrop-blur-sm ${
            jumpActive 
              ? 'bg-pink-600 border-pink-300 translate-y-1 shadow-inner' 
              : 'bg-[#831843]/90 border-pink-500 shadow-lg shadow-pink-900/50'
          }`}
          aria-label="Jump"
        >
          <ArrowUp size={22} className="text-pink-100" />
          <span className="font-display text-[9px] text-pink-200 leading-none mt-0.5 font-black">JUMP</span>
        </button>
      </div>
    </div>
  );
}
