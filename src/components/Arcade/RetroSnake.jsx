import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RotateCcw, Coins, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { soundEngine } from '../../game/systems/SoundEngine';
import { achievementSystem } from '../../game/systems/AchievementSystem';

const GRID_SIZE = 20;
const STEP_MS = 110;

function spawnFoodExcluding(currentSnake) {
  let newFood = null;
  let guard = 0;
  while (
    (!newFood || currentSnake.some((seg) => seg.x === newFood.x && seg.y === newFood.y)) &&
    guard < 400
  ) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
    guard++;
  }
  return newFood || { x: 5, y: 5 };
}

function readSavedHigh() {
  try {
    const saved = localStorage.getItem('reverie_snake_high');
    return saved ? parseInt(saved, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

export function RetroSnake() {
  const initialSnake = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 }
  ];

  const [snake, setSnake] = useState(initialSnake);
  const [food, setFood] = useState(() => spawnFoodExcluding(initialSnake));
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(readSavedHigh);
  const [gameOver, setGameOver] = useState(false);
  const [coinsEarned, setCoinsEarned] = useState(0);

  const stateRef = useRef({
    snake: initialSnake,
    food: { x: 5, y: 5 },
    dir: { x: 0, y: -1 },
    dirQueue: [],
    score: 0,
    highScore: readSavedHigh(),
    coinsEarned: 0
  });

  useEffect(() => {
    stateRef.current.food = food;
  }, []); // sync initial generated food once

  const startGame = useCallback(() => {
    soundEngine.playBlip();
    const initSnake = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 }
    ];
    const nextFood = spawnFoodExcluding(initSnake);
    const st = stateRef.current;
    st.snake = initSnake;
    st.food = nextFood;
    st.dir = { x: 0, y: -1 };
    st.dirQueue = [];
    st.score = 0;
    st.coinsEarned = 0;

    setSnake(initSnake);
    setFood(nextFood);
    setScore(0);
    setCoinsEarned(0);
    setGameOver(false);
    setIsPaused(false);
    setIsPlaying(true);
  }, []);

  const changeDirection = useCallback((newDir) => {
    const st = stateRef.current;
    const lastPlanned = st.dirQueue.length > 0 ? st.dirQueue[st.dirQueue.length - 1] : st.dir;
    if (newDir.x === lastPlanned.x && newDir.y === lastPlanned.y) return;
    if (newDir.x !== 0 && lastPlanned.x !== 0) return;
    if (newDir.y !== 0 && lastPlanned.y !== 0) return;
    if (st.dirQueue.length < 2) {
      st.dirQueue.push(newDir);
      soundEngine.playBlip();
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || isPaused || gameOver) return;

    let rafId = null;
    let lastTs = 0;
    let accMs = 0;

    const tick = (ts) => {
      const dt = lastTs ? Math.min(ts - lastTs, 100) : STEP_MS;
      lastTs = ts;
      accMs += dt;

      if (accMs >= STEP_MS) {
        accMs -= STEP_MS;
        const st = stateRef.current;
        if (st.dirQueue.length > 0) {
          st.dir = st.dirQueue.shift();
        }

        const head = {
          x: st.snake[0].x + st.dir.x,
          y: st.snake[0].y + st.dir.y
        };

        const hitWall = head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
        const ateFood = head.x === st.food.x && head.y === st.food.y;
        const bodyToCheck = ateFood ? st.snake : st.snake.slice(0, -1);
        const hitSelf = bodyToCheck.some((seg) => seg.x === head.x && seg.y === head.y);

        if (hitWall || hitSelf) {
          soundEngine.playDefeat();
          setGameOver(true);
          setIsPlaying(false);
          return;
        }

        const newSnake = [head, ...st.snake];
        if (ateFood) {
          soundEngine.playCoin();
          st.score += 10;
          st.coinsEarned += 1;
          st.food = spawnFoodExcluding(newSnake);
          st.snake = newSnake;

          setScore(st.score);
          setCoinsEarned(st.coinsEarned);
          setFood(st.food);
          setSnake(newSnake);
          achievementSystem.addBonusCoins(1);

          if (st.score > st.highScore) {
            st.highScore = st.score;
            setHighScore(st.score);
            try {
              localStorage.setItem('reverie_snake_high', String(st.score));
            } catch {}
          }
        } else {
          newSnake.pop();
          st.snake = newSnake;
          setSnake(newSnake);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaying, isPaused, gameOver]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        startGame();
        return;
      }
      if (!isPlaying || gameOver) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        changeDirection({ x: 0, y: -1 });
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        changeDirection({ x: 0, y: 1 });
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        changeDirection({ x: -1, y: 0 });
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        changeDirection({ x: 1, y: 0 });
      } else if (e.key === 'p' || e.key === 'P') {
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, gameOver, changeDirection, startGame]);

  return (
    <div className="flex flex-col items-center w-full h-full text-white select-none">
      {/* Top HUD */}
      <div className="w-full p-3 bg-[#110729] border-b border-purple-800 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-xl bg-purple-950 border border-purple-600 font-display font-bold">
            SCORE: <span className="text-yellow-400 text-sm ml-1">{score}</span>
          </div>
          <div className="px-3 py-1 rounded-xl bg-amber-950 border border-yellow-500 font-display font-bold flex items-center gap-1.5">
            <Coins size={14} className="text-yellow-400" />
            <span>+{coinsEarned} COINS</span>
          </div>
        </div>

        <div className="text-slate-300 font-mono">
          HIGH: <strong className="text-cyan-400">{highScore}</strong>
        </div>
      </div>

      {/* Main Grid Board */}
      <div className="relative w-full flex-1 p-3 bg-[#070313] flex items-center justify-center overflow-hidden">
        <div
          className="relative bg-[#0c051f] border-2 border-purple-800 rounded-xl overflow-hidden grid"
          style={{
            width: '280px',
            height: '280px',
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
          }}
        >
          {/* Render Food */}
          <div
            className="bg-pink-500 rounded-sm shadow-md shadow-pink-500 animate-pulse"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1
            }}
          />

          {/* Render Snake */}
          {snake.map((seg, idx) => (
            <div
              key={idx}
              className={`rounded-xs ${
                idx === 0
                  ? 'bg-yellow-400 shadow-sm shadow-yellow-400'
                  : 'bg-emerald-400 border border-[#0c051f]'
              }`}
              style={{
                gridColumnStart: seg.x + 1,
                gridRowStart: seg.y + 1
              }}
            />
          ))}
        </div>

        {/* Pause Overlay */}
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-10">
            <h3 className="font-display text-2xl font-black text-yellow-400 mb-4">
              SNAKE PAUSED
            </h3>
            <button
              onClick={() => setIsPaused(false)}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-display text-xs font-black uppercase tracking-wider cursor-pointer text-white"
            >
              RESUME [P]
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-10 animate-fadeIn">
            <h3 className="font-display text-2xl font-black text-rose-500 mb-1">
              GAME OVER
            </h3>
            <p className="font-body text-xs text-slate-300 mb-1">
              Score: <strong className="text-yellow-400 font-display">{score}</strong>
            </p>
            <p className="font-body text-xs text-yellow-300 mb-4">
              +{coinsEarned} Coins added to festival balance!
            </p>
            <button
              onClick={startGame}
              className="px-6 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 font-display text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>RESTART</span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile Virtual D-Pad */}
      <div className="w-full p-2.5 bg-[#0f0724] border-t border-purple-800 flex items-center justify-center gap-2">
        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); changeDirection({ x: -1, y: 0 }); }}
          className="w-12 h-10 rounded-xl bg-purple-900 border border-purple-600 text-white font-bold active:scale-95 flex items-center justify-center cursor-pointer"
          aria-label="Move Left"
        >
          <ArrowLeft size={16} />
        </button>
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onPointerDown={(e) => { e.preventDefault(); changeDirection({ x: 0, y: -1 }); }}
            className="w-12 h-9 rounded-xl bg-purple-900 border border-purple-600 text-white font-bold active:scale-95 flex items-center justify-center cursor-pointer"
            aria-label="Move Up"
          >
            <ArrowUp size={16} />
          </button>
          <button
            type="button"
            onPointerDown={(e) => { e.preventDefault(); changeDirection({ x: 0, y: 1 }); }}
            className="w-12 h-9 rounded-xl bg-purple-900 border border-purple-600 text-white font-bold active:scale-95 flex items-center justify-center cursor-pointer"
            aria-label="Move Down"
          >
            <ArrowDown size={16} />
          </button>
        </div>
        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); changeDirection({ x: 1, y: 0 }); }}
          className="w-12 h-10 rounded-xl bg-purple-900 border border-purple-600 text-white font-bold active:scale-95 flex items-center justify-center cursor-pointer"
          aria-label="Move Right"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
