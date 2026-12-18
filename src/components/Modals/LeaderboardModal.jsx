import React, { useState, useEffect } from 'react';
import { X, Trophy, Coins, Compass, Gamepad2 } from 'lucide-react';
import { achievementSystem } from '../../game/systems/AchievementSystem';
import { soundEngine } from '../../game/systems/SoundEngine';

export function LeaderboardModal({ onClose }) {
  const [playerCoins, setPlayerCoins] = useState(achievementSystem.getBalance());
  const [playerZones, setPlayerZones] = useState(achievementSystem.state.visitedZones.length || 1);
  const [playerQuests, setPlayerQuests] = useState(achievementSystem.state.claimedIds.length || 0);
  const [runnerHigh, setRunnerHigh] = useState(0);
  const [snakeHigh, setSnakeHigh] = useState(0);
  const [reflexBest, setReflexBest] = useState(null);

  useEffect(() => {
    setPlayerCoins(achievementSystem.getBalance());
    setPlayerZones(achievementSystem.state.visitedZones.length || 1);
    setPlayerQuests(achievementSystem.state.claimedIds.length || 0);

    const rSaved = localStorage.getItem('reverie_runner_highscore');
    if (rSaved) setRunnerHigh(parseInt(rSaved, 10));

    const sSaved = localStorage.getItem('reverie_snake_high');
    if (sSaved) setSnakeHigh(parseInt(sSaved, 10));

    const refSaved = localStorage.getItem('reverie_reflex_best');
    if (refSaved) setReflexBest(parseInt(refSaved, 10));
  }, []);

  const totalCompositeScore =
    playerCoins * 10 +
    playerZones * 500 +
    playerQuests * 300 +
    runnerHigh * 2 +
    snakeHigh * 5 +
    (reflexBest && reflexBest < 300 ? 800 : 200);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-lg">
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#080515] border-2 border-yellow-500 rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-purple-900/60 bg-[#120826]">
          <div className="flex items-center gap-3">
            <Trophy size={24} className="text-yellow-400" />
            <div>
              <h2 className="font-display text-lg sm:text-xl font-black text-white uppercase">
                Arcade Leaderboard
              </h2>
              <p className="font-body text-xs text-purple-200">
                Global rankings will unlock once player auth is enabled
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-900 hover:bg-rose-900 text-slate-200 cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          <div className="p-5 rounded-2xl bg-[#120828] border border-purple-500/60 text-center space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-950 border border-amber-400/60 text-amber-200 font-display text-xs font-black uppercase">
              Auth Setup Pending
            </span>
            <p className="font-body text-sm text-slate-300">
              No fake or placeholder players are listed. Sign-in and live global leaderboards will be connected in a future update.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#13082b] border border-yellow-500/50">
              <div className="text-xs font-display text-yellow-300 font-bold uppercase flex items-center gap-1.5">
                <Trophy size={14} /> Local Score
              </div>
              <div className="font-display text-2xl font-black text-white mt-1">
                {totalCompositeScore.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#13082b] border border-cyan-500/50">
              <div className="text-xs font-display text-cyan-300 font-bold uppercase flex items-center gap-1.5">
                <Compass size={14} /> Stages
              </div>
              <div className="font-display text-2xl font-black text-white mt-1">
                {playerZones} / 5
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#13082b] border border-amber-500/50">
              <div className="text-xs font-display text-amber-300 font-bold uppercase flex items-center gap-1.5">
                <Coins size={14} /> Coins
              </div>
              <div className="font-display text-2xl font-black text-white mt-1">
                {playerCoins}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#110729] border border-purple-800">
            <div className="font-display text-xs font-black text-cyan-300 uppercase mb-3 flex items-center gap-1.5">
              <Gamepad2 size={14} /> Your Mini-Game Personal Bests
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#160b33]">
                <div className="text-xs text-slate-300 font-mono">RUNNER</div>
                <div className="font-display text-base font-black text-yellow-300">{runnerHigh ? `${runnerHigh}m` : '0m'}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#160b33]">
                <div className="text-xs text-slate-300 font-mono">SNAKE</div>
                <div className="font-display text-base font-black text-emerald-300">{snakeHigh ? `${snakeHigh} pts` : '0 pts'}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#160b33]">
                <div className="text-xs text-slate-300 font-mono">REFLEX</div>
                <div className="font-display text-base font-black text-cyan-300">{reflexBest ? `${reflexBest}ms` : '--'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
