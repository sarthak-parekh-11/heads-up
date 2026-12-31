import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Home, Layers, Share2, CheckCircle2, FastForward, ArrowRight, Trophy } from 'lucide-react';
import type { RoundResult, Team } from '../types';
import { getCongratsMessage } from '../utils/gameLogic';
import { audioEngine } from '../utils/audio';

interface ResultsScreenProps {
  result: RoundResult;
  nextTeam?: Team;
  isTeamSession: boolean;
  onPlayAgain: () => void;
  onNextTeamTurn: () => void;
  onViewLeaderboard: () => void;
  onChangeCategory: () => void;
  onBackHome: () => void;
}

export function ResultsScreen({
  result,
  nextTeam,
  isTeamSession,
  onPlayAgain,
  onNextTeamTurn,
  onViewLeaderboard,
  onChangeCategory,
  onBackHome,
}: ResultsScreenProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [sharedMsg, setSharedMsg] = useState<string | null>(null);
  const congrats = getCongratsMessage(result.score, result.accuracy);

  // Animated score reveal + confetti celebration
  useEffect(() => {
    audioEngine.playWinnerFanfare();
    const fire = (originX: number) => {
      confetti({
        particleCount: 55,
        spread: 70,
        origin: { x: originX, y: 0.65 },
        colors: ['#facc15', '#ec4899', '#38bdf8', '#fb923c', '#34d399', '#a855f7'],
      });
    };
    fire(0.25);
    fire(0.75);

    const target = result.score;
    if (target === 0) {
      setDisplayScore(0);
      return;
    }
    let current = 0;
    const stepMs = Math.max(45, Math.min(130, 800 / target));
    const id = window.setInterval(() => {
      current += 1;
      setDisplayScore(current);
      if (current >= target) window.clearInterval(id);
    }, stepMs);
    return () => window.clearInterval(id);
  }, [result.score]);

  const handleShare = async () => {
    const text = `🎬 I scored ${result.score} (${result.accuracy}% accuracy) in HEADS UP – Bollywood & Fun Edition! ${congrats.title} 🏆`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'HEADS UP – Bollywood & Fun Edition', text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setSharedMsg('Score copied to clipboard! 📋');
    } catch {
      setSharedMsg('Ready to brag — share your score!');
    }
    window.setTimeout(() => setSharedMsg(null), 2400);
  };

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-safe pb-safe">
      <main className="animate-screen-fade flex-1 space-y-4 pb-6 pt-3">
        {/* Hero Score Card */}
        <section className="glass-card-strong relative overflow-hidden rounded-[2rem] p-6 text-center shadow-2xl ring-2 ring-yellow-300/35">
          <div className="absolute -top-12 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-yellow-400/20 blur-3xl" />

          <span className="relative inline-block rounded-full bg-yellow-300/20 px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-yellow-200 ring-1 ring-yellow-300/40">
            {congrats.badge}
          </span>

          {result.teamName && (
            <p className="relative mt-2 text-sm font-extrabold text-pink-300">
              {result.teamName}’s Round Complete!
            </p>
          )}

          {/* Animated Score Number */}
          <div className="relative my-3 flex flex-col items-center justify-center">
            <div className="animate-pop-bounce flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 via-orange-400 to-pink-500 shadow-[0_0_45px_rgba(250,204,21,0.45)] ring-4 ring-white/40">
              <span className="font-display text-6xl font-bold text-[#19072d]">
                {displayScore}
              </span>
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-widest text-purple-200">
              Final Score
            </p>
          </div>

          <h1 className="relative font-display text-2xl font-bold text-white sm:text-3xl">
            {congrats.title}
          </h1>
          <p className="relative mt-1 text-xs font-medium text-purple-100/85">
            {congrats.subtitle}
          </p>

          {/* Stats Grid */}
          <div className="relative mt-5 grid grid-cols-4 gap-2">
            <div className="rounded-2xl bg-emerald-500/20 p-2.5 ring-1 ring-emerald-400/35">
              <p className="font-display text-xl font-bold text-emerald-300">{result.correct}</p>
              <p className="text-[10px] font-bold uppercase text-emerald-100/80">Correct</p>
            </div>
            <div className="rounded-2xl bg-amber-500/20 p-2.5 ring-1 ring-amber-400/35">
              <p className="font-display text-xl font-bold text-amber-300">{result.skipped}</p>
              <p className="text-[10px] font-bold uppercase text-amber-100/80">Skipped</p>
            </div>
            <div className="rounded-2xl bg-sky-500/20 p-2.5 ring-1 ring-sky-400/35">
              <p className="font-display text-xl font-bold text-sky-300">{result.totalAttempted}</p>
              <p className="text-[10px] font-bold uppercase text-sky-100/80">Tried</p>
            </div>
            <div className="rounded-2xl bg-pink-500/20 p-2.5 ring-1 ring-pink-400/35">
              <p className="font-display text-xl font-bold text-pink-300">{result.accuracy}%</p>
              <p className="text-[10px] font-bold uppercase text-pink-100/80">Accuracy</p>
            </div>
          </div>
        </section>

        {/* Primary Action Buttons */}
        <section className="space-y-2.5">
          {isTeamSession && nextTeam ? (
            <button
              type="button"
              onClick={onNextTeamTurn}
              className="tap-bounce btn-party animate-pulse-glow flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base tracking-wide"
            >
              <span>{nextTeam.emoji}</span>
              Next Turn: {nextTeam.name}
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : isTeamSession ? (
            <button
              type="button"
              onClick={onViewLeaderboard}
              className="tap-bounce btn-party animate-pulse-glow flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base tracking-wide"
            >
              <Trophy className="h-5 w-5" />
              View Winner &amp; Leaderboard!
            </button>
          ) : (
            <button
              type="button"
              onClick={onPlayAgain}
              className="tap-bounce btn-party animate-pulse-glow flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base tracking-wide"
            >
              <RotateCcw className="h-5 w-5" />
              Play Again
            </button>
          )}

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={onChangeCategory}
              className="tap-bounce glass-card flex flex-col items-center gap-1 rounded-2xl py-3 text-[11px] font-bold text-white hover:bg-white/15"
            >
              <Layers className="h-4 w-4 text-sky-300" />
              Categories
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="tap-bounce glass-card flex flex-col items-center gap-1 rounded-2xl py-3 text-[11px] font-bold text-white hover:bg-white/15"
            >
              <Share2 className="h-4 w-4 text-yellow-300" />
              Share Score
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="tap-bounce glass-card flex flex-col items-center gap-1 rounded-2xl py-3 text-[11px] font-bold text-white hover:bg-white/15"
            >
              <Home className="h-4 w-4 text-pink-300" />
              Home
            </button>
          </div>

          {sharedMsg && (
            <p className="text-center text-xs font-bold text-emerald-300">{sharedMsg}</p>
          )}
        </section>

        {/* Card Breakdown */}
        {result.outcomes.length > 0 && (
          <section className="glass-card rounded-3xl p-4">
            <h2 className="mb-3 font-display text-base font-bold text-white">
              Cards This Round ({result.outcomes.length})
            </h2>
            <div className="scroll-touch max-h-64 space-y-2 overflow-y-auto overscroll-contain pr-1">
              {result.outcomes.map((o, idx) => (
                <div
                  key={`${o.card.id}-${idx}`}
                  className={`flex items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm ${
                    o.status === 'correct'
                      ? 'bg-emerald-500/15 ring-1 ring-emerald-400/30'
                      : 'bg-amber-500/15 ring-1 ring-amber-400/30'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="text-lg">{o.card.emoji}</span>
                    <div className="min-w-0">
                      <p className="truncate font-bold text-white">{o.displayLabel}</p>
                      {o.displaySublabel && (
                        <p className="truncate text-[11px] text-purple-200/75">
                          {o.displaySublabel}
                        </p>
                      )}
                    </div>
                  </div>
                  {o.status === 'correct' ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <FastForward className="h-5 w-5 shrink-0 text-amber-400" />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
