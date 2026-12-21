import React, { useState, useEffect, useRef, useCallback } from 'react';
import { soundEngine } from '../../game/systems/SoundEngine';
import { festivalSchedule } from '../../data/schedule';
import { eventsData } from '../../data/events';
import { Volume2, VolumeX, ArrowRight, Play, Pause, RotateCcw, MapPin, Clock, Heart } from 'lucide-react';

// 21 x 13 real tile maze (1 = wall, 0 = pellet, 2 = power pellet, 3 = empty/spawn)
const BASE_MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,2,1],
  [1,0,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,1,0,1],
  [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
  [0,0,1,1,0,1,1,1,3,3,3,3,3,1,1,1,0,1,1,0,0],
  [1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
  [1,0,1,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,0,1,1,1,0,0,0,0,0,1,1,1,0,1,1,0,1],
  [1,2,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const COLS = 21;
const ROWS = 13;
const TILE = 40; // 840 x 520 canvas

const DIRS = {
  right: { dx: 1, dy: 0, angle: 0 },
  left: { dx: -1, dy: 0, angle: Math.PI },
  up: { dx: 0, dy: -1, angle: -Math.PI / 2 },
  down: { dx: 0, dy: 1, angle: Math.PI / 2 }
};

function isWall(grid, col, row) {
  if (row < 0 || row >= ROWS) return true;
  // Wrap tunnel on row 6
  const c = ((col % COLS) + COLS) % COLS;
  return grid[row]?.[c] === 1;
}

function createInitialState() {
  const grid = BASE_MAP.map((r) => [...r]);
  const walkableSpots = [
    { col: 4, row: 1 }, { col: 16, row: 1 },
    { col: 6, row: 3 }, { col: 14, row: 3 },
    { col: 3, row: 7 }, { col: 17, row: 7 },
    { col: 6, row: 9 }, { col: 14, row: 9 }
  ];
  const stations = festivalSchedule.slice(0, walkableSpots.length).map((ev, idx) => ({
    ...ev,
    col: walkableSpots[idx].col,
    row: walkableSpots[idx].row,
    collected: false
  }));

  let pelletsLeft = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c] === 0 || grid[r][c] === 2) pelletsLeft++;
    }
  }

  return {
    grid,
    pelletsLeft,
    stations,
    pacman: {
      col: 10,
      row: 9,
      x: 10 * TILE + TILE / 2,
      y: 9 * TILE + TILE / 2,
      dir: 'left',
      nextDir: 'left',
      speed: 126, // pixels per second (frame-rate independent)
      mouth: 0.25,
      mouthDir: 1
    },
    ghosts: [
      { name: 'Blinky', color: '#ef4444', col: 10, row: 6, x: 10 * TILE + TILE / 2, y: 6 * TILE + TILE / 2, dir: 'left', speed: 98 },
      { name: 'Pinky', color: '#ec4899', col: 9, row: 6, x: 9 * TILE + TILE / 2, y: 6 * TILE + TILE / 2, dir: 'up', speed: 91 },
      { name: 'Inky', color: '#06b6d4', col: 11, row: 6, x: 11 * TILE + TILE / 2, y: 6 * TILE + TILE / 2, dir: 'right', speed: 86 }
    ],
    frightUntil: 0,
    score: 0,
    lives: 3,
    over: false,
    won: false
  };
}

export function PacmanScheduleMaze({ onAdvanceStage, onClose, onBackToMap, onSelectEvent, isSuspended = false }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [frightTimer, setFrightTimer] = useState(0);
  const [activeEvent, setActiveEvent] = useState(festivalSchedule[0]);
  const [soundMuted, setSoundMuted] = useState(soundEngine.muted);

  const stateRef = useRef(null);
  const rafRef = useRef(null);
  const wallCanvasRef = useRef(null);

  const initGameState = useCallback(() => {
    stateRef.current = createInitialState();
    setScore(0);
    setLives(3);
    setGameOver(false);
    setWon(false);
    setPaused(false);
    setFrightTimer(0);
  }, []);

  const setDirection = useCallback((dir) => {
    if (!stateRef.current) return;
    stateRef.current.pacman.nextDir = dir;
    stateRef.current.pacman.nextDirAt = performance.now();
  }, []);

  // Keyboard Controls
  useEffect(() => {
    if (isSuspended) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        setDirection('up');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setDirection('down');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setDirection('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setDirection('right');
      } else if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setDirection, isSuspended]);

  // 60fps Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!stateRef.current) {
      stateRef.current = createInitialState();
    }
    const ctx = canvas.getContext('2d');

    const OPP = { left: 'right', right: 'left', up: 'down', down: 'up' };
    let lastFrightSec = 0;

    const resetPositions = (st) => {
      st.pacman.x = 10 * TILE + TILE / 2;
      st.pacman.y = 9 * TILE + TILE / 2;
      st.pacman.dir = 'left';
      st.pacman.nextDir = 'left';
      st.pacman.lastTurnCol = -1;
      st.pacman.lastTurnRow = -1;
      st.ghosts[0].x = 10 * TILE + TILE / 2;
      st.ghosts[0].y = 6 * TILE + TILE / 2;
      st.ghosts[0].lastTurnCol = -1;
      st.ghosts[0].lastTurnRow = -1;
      st.ghosts[1].x = 9 * TILE + TILE / 2;
      st.ghosts[1].y = 6 * TILE + TILE / 2;
      st.ghosts[1].lastTurnCol = -1;
      st.ghosts[1].lastTurnRow = -1;
      st.ghosts[2].x = 11 * TILE + TILE / 2;
      st.ghosts[2].y = 6 * TILE + TILE / 2;
      st.ghosts[2].lastTurnCol = -1;
      st.ghosts[2].lastTurnRow = -1;
    };

    const moveEntity = (ent, grid, isPac, pacTarget, frightened, dt) => {
      const spd = frightened && !isPac ? ent.speed * 0.65 : ent.speed;
      const step = spd * dt;

      // Instant 180-degree reversal for responsive Pac-Man controls
      if (isPac && ent.nextDir && ent.nextDir === OPP[ent.dir]) {
        ent.dir = ent.nextDir;
        ent.lastTurnCol = -1;
        ent.lastTurnRow = -1;
      }

      const centerCol = Math.floor(ent.x / TILE);
      const centerRow = Math.floor(ent.y / TILE);
      const cx = centerCol * TILE + TILE / 2;
      const cy = centerRow * TILE + TILE / 2;
      const snapTol = Math.max(step * 0.85, 1.5);
      const atCenter = Math.abs(ent.x - cx) <= snapTol && Math.abs(ent.y - cy) <= snapTol;
      const isNewTile = ent.lastTurnCol !== centerCol || ent.lastTurnRow !== centerRow;

      if (atCenter && (isNewTile || (isPac && ent.stopped))) {
        ent.x = cx;
        ent.y = cy;
        ent.lastTurnCol = centerCol;
        ent.lastTurnRow = centerRow;

        if (isPac) {
          // Expire stale queued turn after 450ms so one old tap doesn't steer unexpectedly later
          if (ent.nextDir !== ent.dir && ent.nextDirAt && performance.now() - ent.nextDirAt > 450) {
            ent.nextDir = ent.dir;
          }
          const nd = DIRS[ent.nextDir];
          if (!isWall(grid, centerCol + nd.dx, centerRow + nd.dy)) {
            ent.dir = ent.nextDir;
          }
          const cd = DIRS[ent.dir];
          if (isWall(grid, centerCol + cd.dx, centerRow + cd.dy)) {
            ent.stopped = true;
            return;
          }
          ent.stopped = false;
        } else {
          const opp = OPP[ent.dir];
          const choices = Object.keys(DIRS).filter((d) => {
            if (d === opp) return false;
            const vec = DIRS[d];
            return !isWall(grid, centerCol + vec.dx, centerRow + vec.dy);
          });
          const valid = choices.length > 0 ? choices : [opp].filter((d) => !isWall(grid, centerCol + DIRS[d].dx, centerRow + DIRS[d].dy));
          if (valid.length > 0) {
            if (frightened) {
              ent.dir = valid[Math.floor(Math.random() * valid.length)];
            } else if (Math.random() < 0.7 && pacTarget) {
              valid.sort((a, b) => {
                const da = Math.hypot((centerCol + DIRS[a].dx) * TILE - pacTarget.x, (centerRow + DIRS[a].dy) * TILE - pacTarget.y);
                const db = Math.hypot((centerCol + DIRS[b].dx) * TILE - pacTarget.x, (centerRow + DIRS[b].dy) * TILE - pacTarget.y);
                return da - db;
              });
              ent.dir = valid[0];
            } else {
              ent.dir = valid[Math.floor(Math.random() * valid.length)];
            }
          }
        }
      }

      if (isPac && ent.stopped) return;

      const d = DIRS[ent.dir];
      ent.x += d.dx * step;
      ent.y += d.dy * step;

      // Wrap-around tunnel
      if (ent.x < -TILE / 2) ent.x = COLS * TILE + TILE / 2;
      if (ent.x > COLS * TILE + TILE / 2) ent.x = -TILE / 2;
    };

    let lastTs = 0;
    const tick = (timestamp) => {
      const dt = lastTs ? Math.min((timestamp - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = timestamp;

      const st = stateRef.current;
      if (!st) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const now = Date.now();
      const frightened = now < st.frightUntil;
      const nextSec = frightened ? Math.ceil((st.frightUntil - now) / 1000) : 0;
      if (nextSec !== lastFrightSec) {
        lastFrightSec = nextSec;
        setFrightTimer(nextSec);
      }

      if (!paused && !st.over && !st.won) {
        const p = st.pacman;
        moveEntity(p, st.grid, true, null, false, dt);

        // Mouth animation (frame-rate independent)
        p.mouth += 1.6 * dt * p.mouthDir;
        if (p.mouth > 0.35 || p.mouth < 0.05) p.mouthDir *= -1;

        // Eat pellets
        const pCol = ((Math.floor(p.x / TILE) % COLS) + COLS) % COLS;
        const pRow = Math.floor(p.y / TILE);
        if (pRow >= 0 && pRow < ROWS) {
          const cell = st.grid[pRow][pCol];
          if (cell === 0) {
            st.grid[pRow][pCol] = 3;
            st.pelletsLeft--;
            st.score += 10;
            setScore(st.score);
            soundEngine.playBlip();
          } else if (cell === 2) {
            st.grid[pRow][pCol] = 3;
            st.pelletsLeft--;
            st.score += 50;
            st.frightUntil = now + 7000;
            setScore(st.score);
            soundEngine.playFanfare();
          }
        }

        // Check event station touch
        for (const ev of st.stations) {
          if (!ev.collected && pCol === ev.col && pRow === ev.row) {
            ev.collected = true;
            st.score += 100;
            setScore(st.score);
            setActiveEvent(ev);
            soundEngine.playCoin();
          }
        }

        if (st.pelletsLeft <= 0) {
          st.won = true;
          setWon(true);
          soundEngine.playFanfare();
        }

        // Move Ghosts & Check Collisions
        for (const g of st.ghosts) {
          moveEntity(g, st.grid, false, p, frightened, dt);
          const dist = Math.hypot(g.x - p.x, g.y - p.y);
          if (dist < TILE * 0.65) {
            if (frightened) {
              st.score += 200;
              setScore(st.score);
              soundEngine.playCoin();
              g.x = 10 * TILE + TILE / 2;
              g.y = 6 * TILE + TILE / 2;
            } else {
              soundEngine.playHit();
              st.lives -= 1;
              setLives(st.lives);
              if (st.lives <= 0) {
                st.over = true;
                setGameOver(true);
              } else {
                resetPositions(st);
              }
              break;
            }
          }
        }
      }

      // RENDER (blit pre-rendered static maze walls from offscreen cache)
      if (!wallCanvasRef.current) {
        const off = document.createElement('canvas');
        off.width = COLS * TILE;
        off.height = ROWS * TILE;
        const octx = off.getContext('2d');
        octx.fillStyle = '#05020e';
        octx.fillRect(0, 0, off.width, off.height);
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            if (BASE_MAP[r][c] === 1) {
              const x = c * TILE;
              const y = r * TILE;
              octx.fillStyle = '#17113b';
              octx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
              octx.strokeStyle = '#3b82f6';
              octx.lineWidth = 2;
              octx.strokeRect(x + 3, y + 3, TILE - 6, TILE - 6);
            }
          }
        }
        wallCanvasRef.current = off;
      }
      ctx.drawImage(wallCanvasRef.current, 0, 0);

      // Draw Pellets only
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const val = st.grid[r][c];
          if (val === 0) {
            ctx.fillStyle = '#fde047';
            ctx.beginPath();
            ctx.arc(c * TILE + TILE / 2, r * TILE + TILE / 2, 4, 0, Math.PI * 2);
            ctx.fill();
          } else if (val === 2) {
            const pulse = 7 + Math.sin(now / 150) * 2;
            ctx.fillStyle = '#f472b6';
            ctx.beginPath();
            ctx.arc(c * TILE + TILE / 2, r * TILE + TILE / 2, pulse, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw Event Stations
      for (const ev of st.stations) {
        const ex = ev.col * TILE + TILE / 2;
        const ey = ev.row * TILE + TILE / 2;
        ctx.fillStyle = ev.collected ? '#10b981' : '#a855f7';
        ctx.beginPath();
        ctx.arc(ex, ey, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ev.collected ? '✓' : '★', ex, ey);
      }

      // Draw Pac-Man
      const p = st.pacman;
      const pAngle = DIRS[p.dir].angle;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(pAngle);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, TILE * 0.38, p.mouth, Math.PI * 2 - p.mouth);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Draw Ghosts
      for (const g of st.ghosts) {
        const gx = g.x;
        const gy = g.y;
        const r = TILE * 0.36;
        ctx.fillStyle = frightened ? '#2563eb' : g.color;
        ctx.beginPath();
        ctx.arc(gx, gy - 2, r, Math.PI, 0);
        ctx.lineTo(gx + r, gy + r);
        ctx.lineTo(gx + r / 2, gy + r - 5);
        ctx.lineTo(gx, gy + r);
        ctx.lineTo(gx - r / 2, gy + r - 5);
        ctx.lineTo(gx - r, gy + r);
        ctx.closePath();
        ctx.fill();

        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(gx - 5, gy - 3, 3.5, 0, Math.PI * 2);
        ctx.arc(gx + 5, gy - 3, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = frightened ? '#fde047' : '#0f172a';
        ctx.beginPath();
        ctx.arc(gx - 4, gy - 3, 1.7, 0, Math.PI * 2);
        ctx.arc(gx + 6, gy - 3, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [paused]);

  const toggleSound = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    soundEngine.setMuted(next, { explicit: true });
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-2.5 sm:p-4 bg-[#04010c] text-white select-none overflow-y-auto gap-2.5">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-purple-900/60 shrink-0">
        <div className="flex items-center gap-2">
          {onBackToMap && (
            <button
              type="button"
              onClick={onBackToMap}
              className="px-3 py-1.5 rounded-lg bg-purple-950 border border-purple-400 text-yellow-300 font-display text-xs font-black cursor-pointer hover:bg-purple-900"
            >
              ← STAGE MAP
            </button>
          )}
          <span className="font-display text-xs sm:text-sm text-yellow-300 font-black uppercase tracking-wider">
            SCHEDULE MAZE
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-yellow-500/50 font-display text-xs text-yellow-300 font-bold">
            SCORE: {score}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-rose-500/50 font-display text-xs text-rose-300 font-bold flex items-center gap-1">
            {Array.from({ length: Math.max(0, lives) }).map((_, i) => (
              <Heart key={i} size={12} fill="#f43f5e" className="text-rose-400" />
            ))}
          </span>
          {frightTimer > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-400 font-display text-xs text-cyan-200 font-bold">
              POWER: {frightTimer}s
            </span>
          )}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="p-2 rounded-lg bg-slate-900 border border-purple-500/60 text-white cursor-pointer"
            aria-label={paused ? 'Resume' : 'Pause'}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button
            type="button"
            onClick={initGameState}
            className="p-2 rounded-lg bg-slate-900 border border-purple-500/60 text-white cursor-pointer"
            aria-label="Restart"
          >
            <RotateCcw size={14} />
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className="p-2 rounded-lg bg-slate-900 border border-purple-500/60 text-white cursor-pointer"
            aria-label="Toggle sound"
          >
            {soundMuted ? <VolumeX size={14} className="text-rose-400" /> : <Volume2 size={14} className="text-emerald-400" />}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-2.5 py-1.5 rounded-lg bg-red-700 hover:bg-red-600 text-white font-display text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* CANVAS STAGE */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center bg-black rounded-2xl border-2 border-blue-500/60 overflow-hidden p-1">
        <canvas
          ref={canvasRef}
          width={COLS * TILE}
          height={ROWS * TILE}
          className="max-w-full max-h-full w-auto h-auto object-contain"
        />

        {(gameOver || won || paused) && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-4 text-center">
            <h3 className="font-display text-2xl sm:text-3xl font-black text-yellow-300 uppercase">
              {won ? 'MAZE CLEARED!' : gameOver ? 'GAME OVER' : 'PAUSED'}
            </h3>
            <p className="font-body text-sm text-slate-200">Score: {score}</p>
            <div className="flex gap-3">
              {paused && !gameOver && !won && (
                <button
                  type="button"
                  onClick={() => setPaused(false)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-display text-xs font-black uppercase cursor-pointer"
                >
                  Resume
                </button>
              )}
              <button
                type="button"
                onClick={initGameState}
                className="px-5 py-2.5 rounded-xl bg-yellow-400 text-slate-950 font-display text-xs font-black uppercase cursor-pointer"
              >
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE TOUCH D-PAD (hidden on desktop lg+) */}
      <div className="grid lg:hidden grid-cols-3 gap-2 w-fit mx-auto shrink-0">
        <button type="button" onPointerDown={(e) => { e.preventDefault(); setDirection('up'); }} className="col-start-2 min-w-11 min-h-11 rounded-xl bg-slate-800 border border-purple-500 font-bold cursor-pointer">▲</button>
        <button type="button" onPointerDown={(e) => { e.preventDefault(); setDirection('left'); }} className="row-start-2 col-start-1 min-w-11 min-h-11 rounded-xl bg-slate-800 border border-purple-500 font-bold cursor-pointer">◀</button>
        <button type="button" onPointerDown={(e) => { e.preventDefault(); setDirection('down'); }} className="row-start-2 col-start-2 min-w-11 min-h-11 rounded-xl bg-slate-800 border border-purple-500 font-bold cursor-pointer">▼</button>
        <button type="button" onPointerDown={(e) => { e.preventDefault(); setDirection('right'); }} className="row-start-2 col-start-3 min-w-11 min-h-11 rounded-xl bg-slate-800 border border-purple-500 font-bold cursor-pointer">▶</button>
      </div>

      {/* BOTTOM ACTIVE EVENT DOSSIER & CONTROLS HINT */}
      <div className="shrink-0 p-3 rounded-2xl bg-[#100724] border border-purple-700/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 rounded bg-purple-900 text-yellow-300 font-display text-xs font-bold uppercase">
              Day {activeEvent?.day || 1}
            </span>
            <span className="font-display text-sm font-black text-white truncate">
              {activeEvent?.title || 'Schedule Highlight'}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs font-body text-slate-300 mt-1 flex-wrap">
            <span className="inline-flex items-center gap-1"><Clock size={12} className="text-cyan-400" /> {activeEvent?.time || 'TBA'}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={12} className="text-pink-400" /> {activeEvent?.venue || 'IIIT Kota'}</span>
            <span className="hidden lg:inline text-slate-400">• Controls: WASD / Arrow Keys • Space: Pause</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeEvent?.eventId && onSelectEvent && (
            <button
              type="button"
              onClick={() => {
                const full = eventsData.find((e) => e.id === activeEvent.eventId);
                if (full) {
                  setPaused(true);
                  onSelectEvent(full);
                }
              }}
              className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display text-xs font-black uppercase cursor-pointer"
            >
              View Event
            </button>
          )}
          {onAdvanceStage && (
            <button
              type="button"
              onClick={onAdvanceStage}
              className="px-3.5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-display text-xs font-black uppercase flex items-center gap-1 cursor-pointer"
            >
              <span>Next Stage</span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
