import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { createGameConfig } from '../../game/GameConfig';
import { getSafeGameDpr } from '../../game/assets';
import { eventBus } from '../../game/EventBus';

export function GameCanvas() {
  const containerRef = useRef(null);
  const gameRef = useRef(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || gameRef.current) return;

    const initW = container.clientWidth || window.innerWidth;
    const initH = container.clientHeight || window.innerHeight;
    const initDpr = getSafeGameDpr(initW, initH);
    const config = createGameConfig(container, initDpr);
    const game = new Phaser.Game(config);
    game.__gameDpr = initDpr;
    if (game.canvas) {
      game.canvas.style.display = 'block';
      game.canvas.style.width = `${initW}px`;
      game.canvas.style.height = `${initH}px`;
    }
    gameRef.current = game;
    window.__PHASER_GAME__ = game;

    // rAF-throttled ResizeObserver for accurate DPR-scaled container dimensions without WebGL thrashing
    let resizeRaf = null;
    const resizeIfChanged = (w, h) => {
      if (w > 0 && h > 0 && game && game.scale) {
        const rw = Math.round(w);
        const rh = Math.round(h);
        const dpr = getSafeGameDpr(rw, rh);
        const bw = Math.max(1, Math.round(rw * dpr));
        const bh = Math.max(1, Math.round(rh * dpr));
        if (game.scale.width !== bw || game.scale.height !== bh || game.__gameDpr !== dpr) {
          if (resizeRaf) cancelAnimationFrame(resizeRaf);
          resizeRaf = requestAnimationFrame(() => {
            if (game && game.scale) {
              game.__gameDpr = dpr;
              game.scale.setZoom(1 / dpr);
              game.scale.resize(bw, bh);
              if (game.canvas) {
                game.canvas.style.width = `${rw}px`;
                game.canvas.style.height = `${rh}px`;
              }
            }
          });
        }
      }
    };

    let resizeObserver = null;
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width, height } = entry.contentRect;
          resizeIfChanged(width, height);
        }
      });
      resizeObserver.observe(container);
    }

    const handleWindowResize = () => {
      if (container) {
        resizeIfChanged(
          container.clientWidth || window.innerWidth,
          container.clientHeight || window.innerHeight
        );
      }
    };

    window.addEventListener('resize', handleWindowResize);

    const handleVisibility = () => {
      if (!game.loop) return;
      if (document.hidden) game.loop.sleep();
      else game.loop.wake();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const unbindPause = eventBus.on('game-paused', (paused) => {
      if (!game.loop) return;
      if (paused) game.loop.sleep();
      else game.loop.wake();
    });

    const unbindProgress = eventBus.on('game-load-progress', (pct) => {
      setLoadProgress(pct || 0);
    });
    const unbindComplete = eventBus.on('game-load-complete', () => {
      setLoadProgress(100);
      setIsLoaded(true);
    });
    const unbindZoneEntered = eventBus.on('zone-entered', () => {
      setIsLoaded(true);
    });

    return () => {
      unbindProgress?.();
      unbindComplete?.();
      unbindZoneEntered?.();
      document.removeEventListener('visibilitychange', handleVisibility);
      unbindPause?.();
      window.removeEventListener('resize', handleWindowResize);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (gameRef.current) {
        if (window.__PHASER_GAME__ === gameRef.current) {
          delete window.__PHASER_GAME__;
        }
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      id="phaser-game-container" 
      onContextMenu={(e) => e.preventDefault()}
      className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#0a0614] select-none"
      style={{ touchAction: 'none', WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#0a0614] pointer-events-none">
          <p className="font-pixel text-[11px] sm:text-xs text-purple-200 tracking-wider">
            LOADING PIXELVERSE... {loadProgress}%
          </p>
          <div className="w-56 sm:w-72 h-2.5 bg-slate-900 border border-purple-500/40 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-purple-500 via-pink-500 to-cyan-400 transition-all duration-150"
              style={{ width: `${Math.max(8, loadProgress)}%` }}
            />
          </div>
        </div>
      )}
      <p className="sr-only">
        Interactive Pixelverse world canvas. Use WASD or Arrow keys to move, Space to jump, and E to interact with portals. All festival events, schedule, sponsors, and contact details are also accessible directly via the top navigation bar.
      </p>
    </div>
  );
}
