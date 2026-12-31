import { useState, useEffect, useRef, useCallback } from 'react';
import { Check, FastForward, Pause, Play, X, Smartphone, Lightbulb, Crosshair, Eye } from 'lucide-react';
import type { CardOutcome, GameCard, GameCategory, GameModeId, GameSettings, Team } from '../types';
import { CardVisual } from '../components/CardVisual';
import { audioEngine } from '../utils/audio';
import { computePortraitTiltDelta, isMotionSupported } from '../utils/motion';
import { calculateOutcomeStats, formatTime, getCardDisplay } from '../utils/gameLogic';

interface GameplayScreenProps {
  deck: GameCard[];
  categoriesById: Record<string, GameCategory>;
  modeId: GameModeId;
  settings: GameSettings;
  activeTeam?: Team;
  onFinishRound: (outcomes: CardOutcome[], elapsedDuration: number) => void;
  onExit: () => void;
}

type Phase = 'ready' | 'playing' | 'paused';
type FeedbackFlash = 'correct' | 'skip' | null;

export function GameplayScreen({
  deck,
  categoriesById,
  modeId,
  settings,
  activeTeam,
  onFinishRound,
  onExit,
}: GameplayScreenProps) {
  const [phase, setPhase] = useState<Phase>('ready');
  const [readyCount, setReadyCount] = useState(3);
  const [timeLeft, setTimeLeft] = useState(settings.duration);
  const [cardIndex, setCardIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<CardOutcome[]>([]);
  const [flash, setFlash] = useState<FeedbackFlash>(null);
  const [cardAnim, setCardAnim] = useState<'in' | 'correct' | 'skip'>('in');
  const [showClueText, setShowClueText] = useState(settings.showHints);
  const [tiltActive, setTiltActive] = useState(false);
  const [tiltHint, setTiltHint] = useState<'neutral' | 'down' | 'up'>('neutral');

  const lockActionRef = useRef(false);
  const baselineBetaRef = useRef(88);
  const lastBetaRef = useRef<number | null>(null);
  const armedRef = useRef(true);
  const finishedRef = useRef(false);
  const outcomesRef = useRef<CardOutcome[]>([]);
  const timeLeftRef = useRef(settings.duration);

  outcomesRef.current = outcomes;
  timeLeftRef.current = timeLeft;

  const currentCard = deck[cardIndex];
  const currentCategory = currentCard ? categoriesById[currentCard.categoryId] : undefined;
  const display = currentCard ? getCardDisplay(currentCard, modeId) : null;
  const score = outcomes.filter((o) => o.status === 'correct').length;

  const finishNow = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    audioEngine.playGameOver();
    onFinishRound(outcomesRef.current, settings.duration);
  }, [onFinishRound, settings.duration]);

  // 3-2-1 Ready countdown ("Put phone on forehead!")
  useEffect(() => {
    if (phase !== 'ready') return;
    audioEngine.playCountdownTick(false);
    const id = window.setInterval(() => {
      setReadyCount((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          audioEngine.playGameStart();
          setPhase('playing');
          return 0;
        }
        audioEngine.playCountdownTick(prev === 2);
        return prev - 1;
      });
    }, 950);
    return () => window.clearInterval(id);
  }, [phase]);

  // Live round countdown timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 10 && next > 0) {
          audioEngine.playWarningTick();
        }
        if (next <= 0) {
          window.clearInterval(id);
          window.setTimeout(() => finishNow(), 50);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, finishNow]);

  const triggerAction = useCallback(
    (status: 'correct' | 'skipped') => {
      if (phase !== 'playing' || lockActionRef.current || !currentCard || finishedRef.current) return;
      if (status === 'skipped' && !settings.allowSkip) return;

      lockActionRef.current = true;
      const d = getCardDisplay(currentCard, modeId);
      const entry: CardOutcome = {
        card: currentCard,
        displayLabel: d.title,
        displaySublabel: d.subtitle,
        status,
      };

      const nextOutcomes = [...outcomesRef.current, entry];
      outcomesRef.current = nextOutcomes;
      setOutcomes(nextOutcomes);

      if (status === 'correct') {
        audioEngine.playCorrect();
        setFlash('correct');
        setCardAnim('correct');
        try {
          navigator.vibrate?.([40]);
        } catch {
          // ignore
        }
      } else {
        audioEngine.playSkip();
        setFlash('skip');
        setCardAnim('skip');
        try {
          navigator.vibrate?.([25, 30, 25]);
        } catch {
          // ignore
        }
      }

      window.setTimeout(() => {
        setFlash(null);
        const nextIdx = cardIndex + 1;
        if (nextIdx >= deck.length) {
          // All cards in deck completed!
          finishNow();
          return;
        }
        setCardIndex(nextIdx);
        setCardAnim('in');
        lockActionRef.current = false;
      }, 280);
    },
    [phase, currentCard, settings.allowSkip, modeId, cardIndex, deck.length, finishNow]
  );

  // Desktop keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase !== 'playing') return;
      if (e.key === 'ArrowUp' || e.key === ' ' || e.key === 'Enter' || e.key.toLowerCase() === 'c') {
        e.preventDefault();
        triggerAction('correct');
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        triggerAction('skipped');
      } else if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        setPhase('paused');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, triggerAction]);

  // Device orientation tilt controls (forehead play!)
  useEffect(() => {
    if (!settings.tiltEnabled || !isMotionSupported() || phase !== 'playing') {
      setTiltActive(false);
      return;
    }

    const threshold = settings.tiltSensitivity;
    const resetZone = Math.max(8, Math.round(threshold * 0.45));

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null) return;
      lastBetaRef.current = e.beta;
      setTiltActive(true);

      const delta = computePortraitTiltDelta(e.beta, e.gamma, baselineBetaRef.current);
      if (delta === null) return;

      if (Math.abs(delta) < resetZone) {
        armedRef.current = true;
        setTiltHint('neutral');
        return;
      }

      if (!armedRef.current) return;

      if (delta <= -threshold) {
        // Tilted screen DOWN -> CORRECT
        armedRef.current = false;
        setTiltHint('down');
        triggerAction('correct');
      } else if (delta >= threshold && settings.allowSkip) {
        // Tilted screen UP -> SKIP
        armedRef.current = false;
        setTiltHint('up');
        triggerAction('skipped');
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [settings.tiltEnabled, settings.tiltSensitivity, settings.allowSkip, phase, triggerAction]);

  const handleCalibrate = () => {
    if (lastBetaRef.current !== null) {
      baselineBetaRef.current = lastBetaRef.current;
      armedRef.current = true;
    } else {
      baselineBetaRef.current = 88;
    }
    audioEngine.playTap();
  };

  // Timer circular SVG math
  const timerRatio = Math.max(0, Math.min(1, timeLeft / settings.duration));
  const ringR = 24;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc * (1 - timerRatio);
  const isUrgent = timeLeft <= 10;

  const progressPercent = deck.length > 0 ? Math.min(100, ((cardIndex + 1) / deck.length) * 100) : 0;

  // Background flash tint
  const bgFlashStyle =
    flash === 'correct'
      ? 'bg-emerald-500/45'
      : flash === 'skip'
      ? 'bg-amber-500/45'
      : 'bg-transparent';

  return (
    <div className="relative z-20 mx-auto flex h-dvh w-full max-w-lg flex-col select-none">
      {/* Full-screen action flash overlay */}
      <div
        className={`pointer-events-none fixed inset-0 z-40 flex items-center justify-center transition-opacity duration-200 ${bgFlashStyle} ${
          flash ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {flash === 'correct' && (
          <div className="animate-pop-bounce rounded-3xl bg-emerald-500 px-8 py-4 text-center shadow-2xl ring-4 ring-white/50">
            <p className="font-display text-4xl font-bold text-white">CORRECT! ✓</p>
            <p className="text-sm font-bold text-emerald-100">+1 Point</p>
          </div>
        )}
        {flash === 'skip' && (
          <div className="animate-pop-bounce rounded-3xl bg-amber-500 px-8 py-4 text-center shadow-2xl ring-4 ring-white/50">
            <p className="font-display text-4xl font-bold text-white">SKIPPED →</p>
            <p className="text-sm font-bold text-amber-100">Next card!</p>
          </div>
        )}
      </div>

      {/* READY 3-2-1 FOREHEAD COUNTDOWN OVERLAY */}
      {phase === 'ready' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#1b093f] via-[#4a1069] to-[#b42c5c] p-6 text-center">
          {activeTeam && (
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-extrabold text-white shadow-lg ring-2 ring-white/40"
              style={{ backgroundColor: activeTeam.color }}
            >
              <span>{activeTeam.emoji}</span>
              <span>{activeTeam.name}’s Turn!</span>
            </div>
          )}
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-md ring-2 ring-white/30">
            <Smartphone className="h-10 w-10 text-yellow-300 animate-bounce" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Place Phone on Your Forehead!
          </h2>
          <p className="mt-1.5 max-w-xs text-sm text-purple-100/90">
            Screen faces your friends — don’t peek!
          </p>
          <div
            key={readyCount}
            className="animate-pop-bounce mt-8 flex h-32 w-32 items-center justify-center rounded-full bg-white/20 font-display text-7xl font-bold text-yellow-300 shadow-[0_0_50px_rgba(250,204,21,0.5)] ring-4 ring-yellow-300/60"
          >
            {readyCount > 0 ? readyCount : 'GO!'}
          </div>
          <button
            type="button"
            onClick={onExit}
            className="mt-10 rounded-full bg-white/15 px-5 py-2 text-xs font-bold text-white/90 hover:bg-white/25"
          >
            Cancel
          </button>
        </div>
      )}

      {/* PAUSED OVERLAY */}
      {phase === 'paused' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 p-6 text-center backdrop-blur-md">
          <div className="glass-card-strong w-full max-w-xs rounded-[2rem] p-6">
            <h2 className="font-display text-3xl font-bold text-white">Paused ⏸️</h2>
            <p className="mt-1 text-sm text-purple-200">
              Score: <strong className="text-yellow-300">{score}</strong> • {formatTime(timeLeft)} left
            </p>
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => setPhase('playing')}
                className="tap-bounce btn-party flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-base"
              >
                <Play className="h-5 w-5 fill-current" />
                Resume Game
              </button>
              <button
                type="button"
                onClick={finishNow}
                className="tap-bounce w-full rounded-2xl bg-sky-500/25 py-3 text-sm font-bold text-sky-100 ring-1 ring-sky-400/40"
              >
                End Round &amp; View Score
              </button>
              <button
                type="button"
                onClick={onExit}
                className="tap-bounce w-full rounded-2xl bg-white/10 py-3 text-sm font-bold text-rose-200"
              >
                Exit to Home
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP HUD */}
      <header className="px-4 pt-safe pb-2">
        <div className="flex items-center justify-between gap-2">
          {/* Score Pill */}
          <div className="glass-card flex items-center gap-2 rounded-2xl px-3.5 py-2">
            <span className="text-lg">🏆</span>
            <div>
              <p className="text-[10px] font-bold uppercase leading-none tracking-wider text-purple-200">
                Score
              </p>
              <p className="font-display text-xl font-bold leading-none text-yellow-300">{score}</p>
            </div>
          </div>

          {/* Center Countdown Ring */}
          <div
            className={`relative flex h-16 w-16 items-center justify-center rounded-full bg-black/35 shadow-lg backdrop-blur-md transition-transform ${
              isUrgent ? 'scale-110 ring-2 ring-rose-400 animate-pulse' : ''
            }`}
          >
            <svg className="h-16 w-16 -rotate-90" viewBox="0 0 60 60">
              <circle
                cx="30"
                cy="30"
                r={ringR}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="5"
              />
              <circle
                cx="30"
                cy="30"
                r={ringR}
                fill="none"
                stroke={isUrgent ? '#fb7185' : '#facc15'}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={ringCirc}
                strokeDashoffset={ringOffset}
                className="transition-all duration-300"
              />
            </svg>
            <span
              className={`absolute font-display text-lg font-bold ${
                isUrgent ? 'text-rose-300' : 'text-white'
              }`}
            >
              {timeLeft}
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            {tiltActive && (
              <button
                type="button"
                onClick={handleCalibrate}
                title="Calibrate forehead angle"
                aria-label="Calibrate tilt angle"
                className="tap-bounce glass-card flex h-10 w-10 items-center justify-center rounded-2xl text-sky-300"
              >
                <Crosshair className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setPhase('paused')}
              aria-label="Pause game"
              className="tap-bounce glass-card flex h-10 w-10 items-center justify-center rounded-2xl text-white"
            >
              <Pause className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExit}
              aria-label="Quit round"
              className="tap-bounce glass-card flex h-10 w-10 items-center justify-center rounded-2xl text-rose-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar & Team / Mode Indicator */}
        <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] font-bold">
          <div className="flex items-center gap-1.5 truncate text-purple-100/90">
            {activeTeam && (
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black text-white"
                style={{ backgroundColor: activeTeam.color }}
              >
                {activeTeam.emoji} {activeTeam.name}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-sky-200">
              <Eye className="h-3 w-3" /> Screen faces friends
            </span>
          </div>
          <span className="shrink-0 text-yellow-200">
            {Math.min(cardIndex + 1, deck.length)} / {deck.length}
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
          <div
            className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* MIDDLE: GIANT VISUAL QUESTION CARD */}
      <main className="scroll-touch flex min-h-0 flex-1 flex-col items-center overflow-y-auto overscroll-contain px-4 py-2 touch-pan-y">
        {currentCard && display && (
          <div
            key={`${currentCard.id}-${cardIndex}`}
            className={`relative my-auto flex w-full shrink-0 flex-col overflow-hidden rounded-[2rem] p-3.5 shadow-2xl ring-2 ring-white/25 ${
              cardAnim === 'in'
                ? 'animate-card-in'
                : cardAnim === 'correct'
                ? 'animate-card-correct'
                : 'animate-card-skip'
            }`}
            style={{
              background:
                currentCategory?.cardBg ||
                'linear-gradient(150deg, #4c1d95 0%, #9d174d 60%, #c2410c 100%)',
            }}
          >
            {/* Card top badges */}
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-yellow-200 backdrop-blur-sm">
                <span>{currentCategory?.emoji || '🎯'}</span>
                {modeId === 'guess-the-movie'
                  ? 'Guess the Movie!'
                  : currentCategory?.shortName || 'Party'}
              </span>
              {currentCard.sublabel && modeId !== 'guess-the-movie' && (
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {currentCard.sublabel}
                </span>
              )}
              {modeId === 'guess-the-movie' && (
                <span className="rounded-full bg-yellow-300 px-2.5 py-0.5 text-[10px] font-black uppercase text-[#1b0938]">
                  🎬 Movie
                </span>
              )}
            </div>

            {/* Large Sharp Image Container */}
            <CardVisual
              card={currentCard}
              category={currentCategory}
              size="lg"
              className="mx-auto aspect-[4/3] w-full max-h-[38dvh] min-h-[150px] ring-2 ring-white/25 shadow-xl"
            />

            {/* Answer Name (large for friends across the room!) */}
            <div className="mt-3 text-center">
              <h2 className="font-display text-3xl font-bold leading-tight text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)] sm:text-4xl">
                {display.title}
              </h2>
              {display.subtitle && (
                <p className="mt-1 text-sm font-extrabold text-yellow-200 drop-shadow">
                  {modeId === 'guess-the-movie' ? display.subtitle : `🎬 ${display.subtitle}`}
                </p>
              )}
              {display.clueLine && (
                <p className="text-xs font-semibold text-white/80">{display.clueLine}</p>
              )}
            </div>

            {/* Optional visual hint box for clue-givers */}
            {currentCard.hints.length > 0 && (
              <div className="mt-2.5">
                {showClueText ? (
                  <button
                    type="button"
                    onClick={() => setShowClueText(false)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-black/28 px-3 py-2 text-center text-xs font-medium text-white/90 ring-1 ring-white/15"
                  >
                    <Lightbulb className="h-3.5 w-3.5 shrink-0 text-yellow-300" />
                    <span className="line-clamp-2">{currentCard.hints[0]}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowClueText(true)}
                    className="mx-auto flex items-center gap-1 rounded-full bg-white/12 px-3 py-1 text-[11px] font-bold text-yellow-200"
                  >
                    <Lightbulb className="h-3 w-3" /> Show hint for friends
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* BOTTOM CONTROLS: Manual Correct & Skip + Tilt Status */}
      <footer className="px-4 pb-safe pt-1">
        {/* Quick status hint strip */}
        <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-purple-100/80">
          <span>
            {settings.allowSkip ? '⬆️ Tilt up: Skip' : 'No skipping'}
          </span>
          <span className="flex items-center gap-1 text-yellow-200">
            <Smartphone className="h-3 w-3" />
            {tiltActive
              ? tiltHint === 'down'
                ? 'Tilted ↓'
                : tiltHint === 'up'
                ? 'Tilted ↑'
                : 'Tilt ready'
              : 'Tap buttons'}
          </span>
          <span>⬇️ Tilt down: Correct</span>
        </div>

        {/* Big Touch-Friendly Buttons */}
        <div className={`grid gap-3 ${settings.allowSkip ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {settings.allowSkip && (
            <button
              type="button"
              onClick={() => triggerAction('skipped')}
              className="tap-bounce flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 py-4 font-display text-lg font-bold text-[#2b1000] shadow-[0_8px_24px_rgba(249,115,22,0.45)] ring-2 ring-white/30"
            >
              <FastForward className="h-6 w-6 fill-current" />
              Skip
            </button>
          )}
          <button
            type="button"
            onClick={() => triggerAction('correct')}
            className="tap-bounce flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 py-4 font-display text-lg font-bold text-[#03261d] shadow-[0_8px_24px_rgba(16,185,129,0.45)] ring-2 ring-white/30"
          >
            <Check className="h-7 w-7 stroke-[3]" />
            Correct!
          </button>
        </div>

        {/* Live mini summary dots */}
        <div className="mt-2 flex items-center justify-center gap-3 text-[11px] font-bold">
          <span className="text-emerald-300">
            ✓ {calculateOutcomeStats(outcomes).correct} Right
          </span>
          <span className="text-amber-300">
            → {calculateOutcomeStats(outcomes).skipped} Skipped
          </span>
        </div>
      </footer>
    </div>
  );
}
