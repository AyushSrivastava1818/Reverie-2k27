import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Sparkles, Menu, Compass } from 'lucide-react';
import { eventBus } from '../../game/EventBus';
import { soundEngine } from '../../game/systems/SoundEngine';

export function MobileControls({ onOpenDirectory, onOpenMap, isPipeNear, isEventNear, isNpcNear }) {
  const [leftActive, setLeftActive] = useState(false);
  const [rightActive, setRightActive] = useState(false);
  const [jumpActive, setJumpActive] = useState(false);
  const dpadRef = useRef(null);
  const dpadPointerId = useRef(null);

  useEffect(() => {
    const resetAll = () => {
      dpadPointerId.current = null;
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

  const updateDpadFromPointer = (clientX) => {
    if (!dpadRef.current) return;
    const rect = dpadRef.current.getBoundingClientRect();
    const isLeft = clientX < rect.left + rect.width / 2;
    setLeftActive(isLeft);
    setRightActive(!isLeft);
    eventBus.emit('mobile-input', { left: isLeft, right: !isLeft });
  };

  const handleDpadDown = (e) => {
    e.preventDefault();
    dpadPointerId.current = e.pointerId;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateDpadFromPointer(e.clientX);
  };

  const handleDpadMove = (e) => {
    if (dpadPointerId.current !== e.pointerId) return;
    e.preventDefault();
    updateDpadFromPointer(e.clientX);
  };

  const handleDpadUp = (e) => {
    if (dpadPointerId.current !== e.pointerId && e.type !== 'lostpointercapture') return;
    e.preventDefault();
    dpadPointerId.current = null;
    setLeftActive(false);
    setRightActive(false);
    eventBus.emit('mobile-input', { left: false, right: false });
  };

  const handleJumpDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setJumpActive(true);
    eventBus.emit('mobile-input', { jump: true });
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(8); } catch {}
    }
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
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(12); } catch {}
    }
  };

  return (
    // Shown on narrow screens AND touch devices (including phones in Desktop Site mode)
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="mobile-controls-bar absolute inset-x-0 bottom-0 z-40 px-2.5 pt-2 pb-[calc(0.85rem+env(safe-area-inset-bottom,0px))] pointer-events-none select-none items-end justify-between gap-1.5"
      style={{ touchAction: 'none', WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
    >
      {/* LEFT CLUSTER: Slide-able Multi-Touch D-Pad Directional Controls */}
      <div
        ref={dpadRef}
        onPointerDown={handleDpadDown}
        onPointerMove={handleDpadMove}
        onPointerUp={handleDpadUp}
        onPointerCancel={handleDpadUp}
        onLostPointerCapture={handleDpadUp}
        onContextMenu={(e) => e.preventDefault()}
        style={{ touchAction: 'none', WebkitTouchCallout: 'none' }}
        className="flex items-center gap-1.5 pointer-events-auto shrink-0"
      >
        <button
          type="button"
          className={`mobile-ctrl-btn w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-transform pointer-events-none ${
            leftActive 
              ? 'bg-purple-600 border-pink-400 translate-y-1 shadow-inner' 
              : 'bg-[#181133]/95 border-purple-500/60 shadow-lg shadow-purple-900/40'
          }`}
          aria-label="Move Left"
        >
          <ArrowLeft size={22} className="text-purple-200" />
        </button>

        <button
          type="button"
          className={`mobile-ctrl-btn w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-transform pointer-events-none ${
            rightActive 
              ? 'bg-purple-600 border-pink-400 translate-y-1 shadow-inner' 
              : 'bg-[#181133]/95 border-purple-500/60 shadow-lg shadow-purple-900/40'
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
          className="mobile-ctrl-pill w-full min-h-7 px-2.5 py-1 bg-purple-950/95 border border-purple-400/50 rounded-lg text-purple-200 text-[10px] font-display font-bold flex items-center justify-center gap-1 shadow-md active:scale-95"
        >
          <Menu size={11} className="text-pink-400 shrink-0" />
          <span>EVENTS</span>
        </button>
        <button
          type="button"
          onClick={onOpenMap}
          className="mobile-ctrl-pill w-full min-h-7 px-2.5 py-1 bg-indigo-950/95 border border-indigo-400/50 rounded-lg text-indigo-200 text-[10px] font-display font-bold flex items-center justify-center gap-1 shadow-md active:scale-95"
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
          onContextMenu={(e) => e.preventDefault()}
          style={{ touchAction: 'none', WebkitTouchCallout: 'none' }}
          className={`mobile-ctrl-btn w-12 h-12 rounded-2xl border-2 flex flex-col items-center justify-center transition-transform active:scale-95 ${
            isPipeNear || isEventNear || isNpcNear
              ? 'bg-amber-500 border-yellow-300 animate-pulse shadow-lg shadow-amber-500/50'
              : 'bg-[#181133]/95 border-amber-500/40 shadow-lg shadow-purple-900/40'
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
          onContextMenu={(e) => e.preventDefault()}
          style={{ touchAction: 'none', WebkitTouchCallout: 'none' }}
          className={`mobile-ctrl-jump w-13 h-13 rounded-2xl border-2 flex flex-col items-center justify-center transition-transform ${
            jumpActive 
              ? 'bg-pink-600 border-pink-300 translate-y-1 shadow-inner' 
              : 'bg-[#831843]/95 border-pink-500 shadow-lg shadow-pink-900/50'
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
