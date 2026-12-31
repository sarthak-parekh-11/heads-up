import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, Home, Layers, Crown } from 'lucide-react';
import type { Team } from '../types';
import { audioEngine } from '../utils/audio';

interface LeaderboardScreenProps {
  teams: Team[];
  onPlayAnotherRound: () => void;
  onRematchReset: () => void;
  onChangeCategory: () => void;
  onBackHome: () => void;
}

export function LeaderboardScreen({
  teams,
  onPlayAnotherRound,
  onRematchReset,
  onChangeCategory,
  onBackHome,
}: LeaderboardScreenProps) {
  const sorted = [...teams].sort(
    (a, b) => b.score - a.score || b.correct - a.correct || a.skipped - b.skipped
  );
  const topScore = sorted[0]?.score ?? 0;
  const winners = sorted.filter((t) => t.score === topScore);
  const isTie = winners.length > 1;

  useEffect(() => {
    audioEngine.playWinnerFanfare();
    const duration = 2200;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#facc15', '#ec4899', '#38bdf8', '#34d399'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#facc15', '#fb923c', '#a855f7', '#34d399'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  const medalFor = (rank: number) => (rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : `#${rank + 1}`);

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-safe pb-safe">
      <main className="animate-screen-fade flex-1 space-y-5 pb-8 pt-4">
        {/* Winner Celebration Banner */}
        <section className="glass-card-strong relative overflow-hidden rounded-[2rem] p-6 text-center shadow-2xl ring-2 ring-yellow-300/50">
          <div className="mx-auto flex h-20 w-20 animate-bounce items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 shadow-[0_0_40px_rgba(250,204,21,0.55)] ring-4 ring-white/40">
            <Crown className="h-10 w-10 text-[#2c1200]" />
          </div>
          <p className="mt-3 text-xs font-black uppercase tracking-[0.22em] text-yellow-300">
            {isTie ? 'Epic Tie!' : 'Party Champions'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">
            {isTie
              ? winners.map((w) => w.name).join(' & ')
              : `${sorted[0]?.emoji} ${sorted[0]?.name} Wins!`}
          </h1>
          <p className="mt-1 text-sm font-semibold text-purple-100/85">
            Winning Score: <span className="text-yellow-300">{topScore} pts</span>
          </p>
        </section>

        {/* Leaderboard List */}
        <section className="glass-card rounded-3xl p-4">
          <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-white">
            <Trophy className="h-5 w-5 text-yellow-300" />
            Team Leaderboard
          </h2>
          <div className="space-y-2.5">
            {sorted.map((team, idx) => {
              const attempted = team.correct + team.skipped;
              const acc = attempted > 0 ? Math.round((team.correct / attempted) * 100) : 0;
              return (
                <div
                  key={team.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl p-3.5 transition ${
                    idx === 0
                      ? 'bg-gradient-to-r from-yellow-400/25 via-orange-400/20 to-pink-500/20 ring-2 ring-yellow-300/60'
                      : 'bg-white/6 ring-1 ring-white/10'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="w-8 text-center font-display text-xl font-bold">
                      {medalFor(idx)}
                    </span>
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl shadow"
                      style={{ backgroundColor: team.color }}
                    >
                      {team.emoji}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-base font-bold text-white">
                        {team.name}
                      </p>
                      <p className="text-[11px] font-medium text-purple-200/80">
                        {team.roundsPlayed} rd • {acc}% accuracy • {team.skipped} skipped
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-bold text-yellow-300">
                      {team.score}
                    </p>
                    <p className="text-[10px] font-bold uppercase text-purple-200/70">pts</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Actions */}
        <section className="space-y-2.5">
          <button
            type="button"
            onClick={onPlayAnotherRound}
            className="tap-bounce btn-party flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base tracking-wide"
          >
            <RotateCcw className="h-5 w-5" />
            Play Another Round (Keep Scores)
          </button>
          <button
            type="button"
            onClick={onRematchReset}
            className="tap-bounce glass-card w-full rounded-2xl py-3.5 text-sm font-bold text-yellow-200 hover:bg-white/15"
          >
            Fresh Rematch (Reset to 0)
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onChangeCategory}
              className="tap-bounce glass-card flex items-center justify-center gap-1.5 rounded-2xl py-3 text-xs font-bold text-white hover:bg-white/15"
            >
              <Layers className="h-4 w-4 text-sky-300" />
              Change Category
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="tap-bounce glass-card flex items-center justify-center gap-1.5 rounded-2xl py-3 text-xs font-bold text-white hover:bg-white/15"
            >
              <Home className="h-4 w-4 text-pink-300" />
              Back to Home
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
