import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { createGameConfig } from '../../game/GameConfig';
import { eventBus } from '../../game/EventBus';

export function GameCanvas() {
  const containerRef = useRef(null);
  const gameRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || gameRef.current) return;

    const config = createGameConfig(container);
    const game = new Phaser.Game(config);
    gameRef.current = game;
    window.__PHASER_GAME__ = game;

    // Use ResizeObserver for accurate container dimensions
    let resizeObserver = null;
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width, height } = entry.contentRect;
          if (width > 0 && height > 0 && game && game.scale) {
            game.scale.resize(width, height);
            game.scale.refresh();
          }
        }
      });
      resizeObserver.observe(container);
    }

    const handleWindowResize = () => {
      if (game && game.scale && container) {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        game.scale.resize(w, h);
        game.scale.refresh();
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

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      unbindPause?.();
      window.removeEventListener('resize', handleWindowResize);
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
      className="w-full h-full flex items-center justify-center overflow-hidden bg-[#0a0614] select-none"
      style={{ touchAction: 'none' }}
    >
      <p className="sr-only">
        Interactive Pixelverse world canvas. Use WASD or Arrow keys to move, Space to jump, and E to interact with portals. All festival events, schedule, sponsors, and contact details are also accessible directly via the top navigation bar.
      </p>
    </div>
  );
}
