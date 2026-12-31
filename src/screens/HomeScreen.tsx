import { Play, HelpCircle, Sparkles, Trophy, ChevronRight, Layers } from 'lucide-react';
import type { GameCategory, GameModeId, HighScoreEntry } from '../types';
import { GAME_MODES } from '../data/gameModes';
import { HeaderBar } from '../components/HeaderBar';

interface HomeScreenProps {
  categories: GameCategory[];
  cardCounts: Record<string, number>;
  highScores: HighScoreEntry[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
  onOpenHowToPlay: () => void;
  onStartGame: () => void;
  onSelectCategoryQuick: (catId: GameCategory['id']) => void;
  onSelectMode: (modeId: GameModeId) => void;
  onExploreCategories: () => void;
}

export function HomeScreen({
  categories,
  cardCounts,
  highScores,
  soundEnabled,
  onToggleSound,
  onOpenSettings,
  onOpenHowToPlay,
  onStartGame,
  onSelectCategoryQuick,
  onSelectMode,
  onExploreCategories,
}: HomeScreenProps) {
  const bestScore = highScores[0]?.score ?? 0;

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-lg flex-col pb-safe">
      <HeaderBar
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onOpenSettings={onOpenSettings}
      />

      <main className="animate-screen-fade flex-1 space-y-5 px-4 pb-8">
        {/* Hero Card */}
        <section className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-purple-900/60 to-indigo-950/80 shadow-2xl">
          <div className="relative h-52 w-full overflow-hidden sm:h-56">
            <img
              src="/assets/hero-banner.jpg"
              alt="HEADS UP Bollywood & Fun Edition"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#170936] via-[#170936]/35 to-transparent" />

            {/* Top badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-yellow-300 backdrop-blur-md ring-1 ring-yellow-300/35">
              <Sparkles className="h-3.5 w-3.5" />
              Bollywood &amp; Fun Edition
            </div>

            {bestScore > 0 && (
              <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-bold text-amber-200 backdrop-blur-md ring-1 ring-white/20">
                <Trophy className="h-3 w-3 text-yellow-300" />
                Best: {bestScore}
              </div>
            )}
          </div>

          <div className="relative -mt-8 px-5 pb-5 text-center">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(236,72,153,0.55)] sm:text-5xl">
              <span className="bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-400 bg-clip-text text-transparent">
                HEADS UP
              </span>
            </h1>
            <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.22em] text-sky-300">
              Bollywood &amp; Fun Edition
            </p>
            <p className="mx-auto mt-2.5 max-w-xs text-sm font-medium leading-snug text-purple-100/90">
              Put your phone on your forehead and guess the fun!
            </p>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={onStartGame}
              className="tap-bounce btn-party animate-pulse-glow mt-5 flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-lg tracking-wide"
            >
              <Play className="h-6 w-6 fill-current" />
              Start Game
            </button>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onExploreCategories}
                className="tap-bounce glass-card flex items-center justify-center gap-1.5 rounded-2xl py-3 text-xs font-bold text-white hover:bg-white/15"
              >
                <Layers className="h-4 w-4 text-sky-300" />
                Explore Categories
              </button>
              <button
                type="button"
                onClick={onOpenHowToPlay}
                className="tap-bounce glass-card flex items-center justify-center gap-1.5 rounded-2xl py-3 text-xs font-bold text-white hover:bg-white/15"
              >
                <HelpCircle className="h-4 w-4 text-yellow-300" />
                How to Play
              </button>
            </div>
          </div>
        </section>

        {/* Special Party Modes */}
        <section>
          <div className="mb-2.5 flex items-center justify-between px-1">
            <h2 className="font-display text-lg font-bold text-white">Special Game Modes</h2>
            <span className="text-[11px] font-semibold text-pink-300">Swipe →</span>
          </div>
          <div className="no-scrollbar scroll-touch -mx-4 flex gap-3 overflow-x-auto overscroll-x-contain px-4 pb-1">
            {GAME_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => onSelectMode(mode.id)}
                className={`tap-bounce relative flex w-40 shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${mode.gradient} p-3.5 text-left shadow-lg ring-1 ring-white/20`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-3xl drop-shadow">{mode.emoji}</span>
                  {mode.badge && (
                    <span className="rounded-full bg-black/30 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-yellow-200 backdrop-blur-sm">
                      {mode.badge}
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <p className="font-display text-sm font-bold leading-tight text-white">
                    {mode.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-white/85">{mode.tagline}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Explore Categories Preview Grid */}
        <section>
          <div className="mb-2.5 flex items-center justify-between px-1">
            <h2 className="font-display text-lg font-bold text-white">Explore Categories</h2>
            <button
              type="button"
              onClick={onExploreCategories}
              className="flex items-center gap-0.5 text-xs font-bold text-yellow-300 hover:text-yellow-200"
            >
              See all <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategoryQuick(cat.id)}
                className="tap-bounce glass-card group relative overflow-hidden rounded-3xl text-left transition hover:ring-2 hover:ring-white/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={cat.thumbnail}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120729]/90 via-transparent to-transparent" />
                  <span className="absolute top-2 right-2 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                    {cardCounts[cat.id] || 0} cards
                  </span>
                </div>
                <div className="p-3 pt-2">
                  <p className="flex items-center gap-1.5 font-display text-sm font-bold leading-tight text-white">
                    <span>{cat.emoji}</span>
                    <span className="truncate">{cat.shortName}</span>
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-purple-200/80">
                    {cat.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* How to Play Banner */}
        <section
          onClick={onOpenHowToPlay}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onOpenHowToPlay()}
          className="tap-bounce glass-card flex cursor-pointer items-center gap-3.5 rounded-3xl p-4 ring-1 ring-white/15 hover:bg-white/12"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-2xl shadow-lg">
            📲
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-bold text-white">New to Heads Up?</h3>
            <p className="text-xs text-purple-200/85">
              Tilt down when correct, tilt up to skip — takes 10 seconds to learn!
            </p>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-yellow-300" />
        </section>
      </main>
    </div>
  );
}
