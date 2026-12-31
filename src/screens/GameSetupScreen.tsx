import { Play, Plus, Trash2, Users, Timer, Flame, Smartphone, Music, Volume2, FastForward, Shuffle, Ban, Lightbulb } from 'lucide-react';
import type { BollywoodEra, Difficulty, GameModeId, GameSettings, Team, TeamMode } from '../types';
import { GAME_MODES } from '../data/gameModes';
import { HeaderBar } from '../components/HeaderBar';
import { isMotionSupported, requestMotionPermission } from '../utils/motion';

interface GameSetupScreenProps {
  modeId: GameModeId;
  settings: GameSettings;
  teams: Team[];
  deckPreviewCount: number;
  selectedCategoryNames: string[];
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onUpdateTeams: (teams: Team[]) => void;
  onBack: () => void;
  onChangeMode: (mode: GameModeId) => void;
  onOpenSettings: () => void;
  onStartPlaying: () => void;
}

const DURATIONS = [30, 60, 90, 120];
const DIFFICULTIES: { id: Difficulty; label: string; emoji: string }[] = [
  { id: 'all', label: 'Mixed', emoji: '🎭' },
  { id: 'easy', label: 'Easy', emoji: '😊' },
  { id: 'medium', label: 'Medium', emoji: '🔥' },
  { id: 'hard', label: 'Hard', emoji: '🤯' },
];
const ERAS: { id: BollywoodEra; label: string }[] = [
  { id: 'all', label: 'All Eras' },
  { id: '90s', label: '90s Classics' },
  { id: '2000s', label: '2000s Hits' },
  { id: 'new', label: 'New Bollywood' },
];

const TEAM_EMOJIS = ['🦁', '🔥', '👑', '⚡', '🎉', '🎬', '💎', '🚀'];
const TEAM_COLORS = ['#ec4899', '#38bdf8', '#facc15', '#34d399', '#a78bfa', '#fb923c'];

export function GameSetupScreen({
  modeId,
  settings,
  teams,
  deckPreviewCount,
  selectedCategoryNames,
  onUpdateSettings,
  onUpdateTeams,
  onBack,
  onChangeMode,
  onOpenSettings,
  onStartPlaying,
}: GameSetupScreenProps) {
  const modeInfo = GAME_MODES.find((m) => m.id === modeId);

  const handleTeamModeChange = (mode: TeamMode) => {
    onUpdateSettings({ teamMode: mode });
    if (mode === 'two-teams' && teams.length !== 2) {
      onUpdateTeams([
        { id: 't1', name: 'Team A', color: TEAM_COLORS[0], emoji: '🦁', score: 0, correct: 0, skipped: 0, roundsPlayed: 0 },
        { id: 't2', name: 'Team B', color: TEAM_COLORS[1], emoji: '🔥', score: 0, correct: 0, skipped: 0, roundsPlayed: 0 },
      ]);
    } else if (mode === 'multi-team' && teams.length < 3) {
      onUpdateTeams([
        { id: 't1', name: 'Team A', color: TEAM_COLORS[0], emoji: '🦁', score: 0, correct: 0, skipped: 0, roundsPlayed: 0 },
        { id: 't2', name: 'Team B', color: TEAM_COLORS[1], emoji: '🔥', score: 0, correct: 0, skipped: 0, roundsPlayed: 0 },
        { id: 't3', name: 'Team C', color: TEAM_COLORS[2], emoji: '👑', score: 0, correct: 0, skipped: 0, roundsPlayed: 0 },
      ]);
    }
  };

  const addTeam = () => {
    if (teams.length >= 6) return;
    const idx = teams.length;
    onUpdateTeams([
      ...teams,
      {
        id: `t-${Date.now()}`,
        name: `Team ${String.fromCharCode(65 + idx)}`,
        color: TEAM_COLORS[idx % TEAM_COLORS.length],
        emoji: TEAM_EMOJIS[idx % TEAM_EMOJIS.length],
        score: 0,
        correct: 0,
        skipped: 0,
        roundsPlayed: 0,
      },
    ]);
  };

  const handleStart = async () => {
    if (settings.tiltEnabled && isMotionSupported()) {
      await requestMotionPermission();
    }
    onStartPlaying();
  };

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-lg flex-col">
      <HeaderBar
        title="Game Setup"
        subtitle={`${deckPreviewCount} cards in deck`}
        onBack={onBack}
        soundEnabled={settings.soundEnabled}
        onToggleSound={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
        onOpenSettings={onOpenSettings}
      />

      <main className="animate-screen-fade flex-1 space-y-4 px-4 pb-32">
        {/* Selected mode & deck summary */}
        <section className="glass-card rounded-3xl p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${
                  modeInfo?.gradient || 'from-fuchsia-600 to-orange-500'
                } text-2xl shadow-lg`}
              >
                {modeInfo?.emoji || '🎬'}
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">
                  {modeInfo?.name || 'Classic Party Mode'}
                </h2>
                <p className="text-[11px] text-purple-200/80">
                  {selectedCategoryNames.length > 0
                    ? selectedCategoryNames.slice(0, 3).join(', ') +
                      (selectedCategoryNames.length > 3 ? ` +${selectedCategoryNames.length - 3}` : '')
                    : modeInfo?.tagline}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-yellow-300/20 px-2.5 py-1 text-xs font-extrabold text-yellow-200">
              {deckPreviewCount} cards
            </span>
          </div>

          {/* Quick mode switcher pills */}
          <div className="no-scrollbar scroll-touch mt-3 flex gap-1.5 overflow-x-auto overscroll-x-contain pb-0.5">
            <button
              type="button"
              onClick={() => onChangeMode('classic')}
              className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                modeId === 'classic'
                  ? 'bg-white text-[#170936]'
                  : 'bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              🎯 Selected
            </button>
            {GAME_MODES.filter((m) => m.id !== 'custom').map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onChangeMode(m.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                  modeId === m.id
                    ? 'bg-white text-[#170936]'
                    : 'bg-white/10 text-purple-100 hover:bg-white/20'
                }`}
              >
                {m.emoji} {m.name}
              </button>
            ))}
          </div>
        </section>

        {/* Era selector for Bollywood Eras mode */}
        {modeId === 'eras-bollywood' && (
          <section className="glass-card rounded-3xl p-4">
            <h3 className="mb-2.5 font-display text-sm font-bold text-yellow-300">
              📼 Pick Bollywood Era
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {ERAS.map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => onUpdateSettings({ era: era.id })}
                  className={`tap-bounce rounded-2xl py-2.5 text-xs font-bold transition ${
                    settings.era === era.id
                      ? 'bg-gradient-to-r from-pink-500 to-amber-400 text-[#18072b] shadow-lg'
                      : 'bg-white/8 text-white hover:bg-white/15'
                  }`}
                >
                  {era.label}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Duration */}
        <section className="glass-card rounded-3xl p-4">
          <h3 className="mb-2.5 flex items-center gap-1.5 font-display text-sm font-bold text-white">
            <Timer className="h-4 w-4 text-sky-300" />
            Game Duration
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {DURATIONS.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => onUpdateSettings({ duration: sec })}
                className={`tap-bounce rounded-2xl py-3 text-center transition ${
                  settings.duration === sec
                    ? 'bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg ring-2 ring-white/50'
                    : 'bg-white/8 text-purple-100 hover:bg-white/15'
                }`}
              >
                <span className="block font-display text-lg font-bold leading-none">{sec}</span>
                <span className="text-[10px] font-semibold uppercase opacity-80">sec</span>
              </button>
            ))}
          </div>
        </section>

        {/* Difficulty */}
        <section className="glass-card rounded-3xl p-4">
          <h3 className="mb-2.5 flex items-center gap-1.5 font-display text-sm font-bold text-white">
            <Flame className="h-4 w-4 text-orange-400" />
            Difficulty
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {DIFFICULTIES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onUpdateSettings({ difficulty: d.id })}
                className={`tap-bounce rounded-2xl py-2.5 text-center transition ${
                  settings.difficulty === d.id
                    ? 'bg-gradient-to-br from-orange-400 to-pink-500 text-white shadow-lg ring-2 ring-white/50'
                    : 'bg-white/8 text-purple-100 hover:bg-white/15'
                }`}
              >
                <span className="block text-base">{d.emoji}</span>
                <span className="text-[11px] font-bold">{d.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Players / Teams */}
        <section className="glass-card rounded-3xl p-4">
          <h3 className="mb-2.5 flex items-center gap-1.5 font-display text-sm font-bold text-white">
            <Users className="h-4 w-4 text-pink-300" />
            Players / Teams
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'solo', label: 'Solo', sub: 'With friends' },
                { id: 'two-teams', label: '2 Teams', sub: 'A vs B' },
                { id: 'multi-team', label: 'Multi Team', sub: 'Up to 6' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleTeamModeChange(opt.id)}
                className={`tap-bounce rounded-2xl px-2 py-2.5 text-center transition ${
                  settings.teamMode === opt.id
                    ? 'bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white shadow-lg ring-2 ring-white/40'
                    : 'bg-white/8 text-purple-100 hover:bg-white/15'
                }`}
              >
                <p className="text-xs font-bold">{opt.label}</p>
                <p className="text-[10px] opacity-80">{opt.sub}</p>
              </button>
            ))}
          </div>

          {settings.teamMode !== 'solo' && (
            <div className="mt-3 space-y-2">
              {teams.map((team, idx) => (
                <div
                  key={team.id}
                  className="flex items-center gap-2 rounded-2xl bg-black/25 p-2 ring-1 ring-white/10"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg shadow"
                    style={{ backgroundColor: team.color }}
                  >
                    {team.emoji}
                  </span>
                  <input
                    type="text"
                    value={team.name}
                    maxLength={20}
                    onChange={(e) => {
                      const next = [...teams];
                      next[idx] = { ...team, name: e.target.value };
                      onUpdateTeams(next);
                    }}
                    placeholder={`Team ${idx + 1}`}
                    className="min-w-0 flex-1 rounded-xl bg-white/10 px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-yellow-300"
                  />
                  {settings.teamMode === 'multi-team' && teams.length > 2 && (
                    <button
                      type="button"
                      onClick={() => onUpdateTeams(teams.filter((t) => t.id !== team.id))}
                      aria-label="Remove team"
                      className="rounded-xl p-2 text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}

              {settings.teamMode === 'multi-team' && teams.length < 6 && (
                <button
                  type="button"
                  onClick={addTeam}
                  className="tap-bounce flex w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-white/25 py-2 text-xs font-bold text-sky-200 hover:bg-white/10"
                >
                  <Plus className="h-4 w-4" />
                  Add Another Team
                </button>
              )}
            </div>
          )}
        </section>

        {/* Additional Settings Toggles */}
        <section className="glass-card rounded-3xl p-4">
          <h3 className="mb-2.5 font-display text-sm font-bold text-white">Additional Options</h3>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { key: 'soundEnabled', label: 'Sound Effects', icon: Volume2 },
                { key: 'musicEnabled', label: 'Party Music', icon: Music },
                { key: 'allowSkip', label: 'Allow Skipping', icon: FastForward },
                { key: 'randomize', label: 'Randomise Cards', icon: Shuffle },
                { key: 'avoidRepeats', label: 'Avoid Repeats', icon: Ban },
                { key: 'tiltEnabled', label: 'Tilt Controls', icon: Smartphone },
                { key: 'showHints', label: 'Clue Hints', icon: Lightbulb },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = settings[opt.key];
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => onUpdateSettings({ [opt.key]: !active })}
                  className={`tap-bounce flex items-center gap-2 rounded-2xl px-3 py-2.5 text-left text-xs font-bold transition ${
                    active
                      ? 'bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400/50'
                      : 'bg-white/6 text-purple-200/70 ring-1 ring-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Sticky Start Playing Button */}
      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-lg bg-gradient-to-t from-[#0e0722] via-[#0e0722]/95 to-transparent px-4 pb-safe pt-3">
        <button
          type="button"
          onClick={handleStart}
          className="tap-bounce btn-party animate-pulse-glow flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-lg tracking-wide"
        >
          <Play className="h-6 w-6 fill-current" />
          Start Playing!
        </button>
      </div>
    </div>
  );
}
