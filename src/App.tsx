import { useState, useMemo, useEffect, useCallback } from 'react';
import type {
  CardOutcome,
  CategoryId,
  CustomCategoryData,
  GameCard,
  GameModeId,
  GameSettings,
  HighScoreEntry,
  RoundResult,
  ScreenId,
  Team,
} from './types';
import { BUILTIN_CATEGORIES } from './data/categories';
import { BUILTIN_CARDS } from './data/cards';
import { buildDeck, calculateOutcomeStats } from './utils/gameLogic';
import { audioEngine } from './utils/audio';
import {
  addHighScore,
  addSeenCardIds,
  clearHighScores,
  clearSeenCardIds,
  loadCustomCategories,
  loadHighScores,
  loadSeenCardIds,
  loadSettings,
  saveCustomCategories,
  saveSettings,
} from './utils/storage';

import { FloatingBackdrop } from './components/FloatingBackdrop';
import { HowToPlayModal } from './components/HowToPlayModal';
import { SettingsModal } from './components/SettingsModal';
import { CustomCategoryModal } from './components/CustomCategoryModal';

import { HomeScreen } from './screens/HomeScreen';
import { CategorySelectScreen } from './screens/CategorySelectScreen';
import { GameSetupScreen } from './screens/GameSetupScreen';
import { GameplayScreen } from './screens/GameplayScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { LeaderboardScreen } from './screens/LeaderboardScreen';

const INITIAL_TEAMS: Team[] = [
  { id: 't1', name: 'Team A', color: '#ec4899', emoji: '🦁', score: 0, correct: 0, skipped: 0, roundsPlayed: 0 },
  { id: 't2', name: 'Team B', color: '#38bdf8', emoji: '🔥', score: 0, correct: 0, skipped: 0, roundsPlayed: 0 },
];

export function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [customCategories, setCustomCategories] = useState<CustomCategoryData[]>(() => loadCustomCategories());
  const [highScores, setHighScores] = useState<HighScoreEntry[]>(() => loadHighScores());
  const [seenCardIds, setSeenCardIds] = useState<string[]>(() => loadSeenCardIds());

  const [selectedCategoryIds, setSelectedCategoryIds] = useState<CategoryId[]>(['actors', 'characters']);
  const [activeMode, setActiveMode] = useState<GameModeId>('classic');
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [activeTeamIndex, setActiveTeamIndex] = useState(0);
  const [activeDeck, setActiveDeck] = useState<GameCard[]>([]);
  const [lastResult, setLastResult] = useState<RoundResult | null>(null);
  const [roundNonce, setRoundNonce] = useState(0);

  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCustomCreator, setShowCustomCreator] = useState(false);

  // Sync audio preferences
  useEffect(() => {
    audioEngine.setSoundEnabled(settings.soundEnabled);
    audioEngine.setMusicEnabled(settings.musicEnabled);
  }, [settings.soundEnabled, settings.musicEnabled]);

  // Reset scroll to top cleanly whenever switching screens
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [screen]);

  // Prevent background page scrolling while a modal is open
  const anyModalOpen = showHowToPlay || showSettings || showCustomCreator;
  useEffect(() => {
    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [anyModalOpen]);

  const allCategories = useMemo(
    () => [...BUILTIN_CATEGORIES, ...customCategories.map((c) => c.category)],
    [customCategories]
  );

  const categoriesById = useMemo(
    () => Object.fromEntries(allCategories.map((c) => [c.id, c])),
    [allCategories]
  );

  const allCards = useMemo(
    () => [...BUILTIN_CARDS, ...customCategories.flatMap((c) => c.cards)],
    [customCategories]
  );

  const cardCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of allCards) {
      counts[c.categoryId] = (counts[c.categoryId] || 0) + 1;
    }
    return counts;
  }, [allCards]);

  const previewDeck = useMemo(
    () => buildDeck(allCards, selectedCategoryIds, activeMode, settings, seenCardIds),
    [allCards, selectedCategoryIds, activeMode, settings, seenCardIds]
  );

  const selectedCategoryNames = useMemo(
    () =>
      selectedCategoryIds
        .map((id) => categoriesById[id]?.shortName)
        .filter((n): n is string => Boolean(n)),
    [selectedCategoryIds, categoriesById]
  );

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    audioEngine.unlock();
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const toggleSound = () => {
    audioEngine.unlock();
    updateSettings({ soundEnabled: !settings.soundEnabled });
  };

  const launchRound = useCallback(
    (teamIdx = 0) => {
      audioEngine.unlock();
      const deck = buildDeck(allCards, selectedCategoryIds, activeMode, settings, seenCardIds);
      const finalDeck = deck.length > 0 ? deck : [...allCards];
      setActiveDeck(finalDeck);
      setActiveTeamIndex(teamIdx);
      setRoundNonce((n) => n + 1);
      setScreen('gameplay');
    },
    [allCards, selectedCategoryIds, activeMode, settings, seenCardIds]
  );

  const handleSelectModeFromHome = (modeId: GameModeId) => {
    audioEngine.unlock();
    audioEngine.playTap();
    setActiveMode(modeId);
    if (modeId === 'random-mix') {
      setSelectedCategoryIds(allCategories.map((c) => c.id));
      setScreen('setup');
    } else if (modeId === 'bollywood-special') {
      setSelectedCategoryIds(['actors', 'characters']);
      setScreen('setup');
    } else if (modeId === 'guess-the-movie') {
      setSelectedCategoryIds(['characters']);
      setScreen('setup');
    } else if (modeId === 'eras-bollywood') {
      setSelectedCategoryIds(['actors', 'characters']);
      setScreen('setup');
    } else if (modeId === 'family-fun') {
      setSelectedCategoryIds(['fruits', 'dryfruits', 'objects', 'actors']);
      setScreen('setup');
    } else if (modeId === 'rapid-fire') {
      updateSettings({ duration: 30 });
      setScreen('categories');
    } else if (modeId === 'custom') {
      if (customCategories.length === 0) {
        setShowCustomCreator(true);
      } else {
        setSelectedCategoryIds(customCategories.map((c) => c.category.id));
        setScreen('categories');
      }
    } else {
      setScreen('categories');
    }
  };

  const handleFinishRound = (outcomes: CardOutcome[], elapsedDuration: number) => {
    const stats = calculateOutcomeStats(outcomes);
    const isTeamSession = settings.teamMode !== 'solo';
    const currentTeam = isTeamSession ? teams[activeTeamIndex] : undefined;

    // Persist seen cards so repeats are avoided
    const playedIds = outcomes.map((o) => o.card.id);
    if (playedIds.length > 0) {
      addSeenCardIds(playedIds);
      setSeenCardIds(loadSeenCardIds());
    }

    // Update team score
    if (currentTeam) {
      setTeams((prev) =>
        prev.map((t, i) =>
          i === activeTeamIndex
            ? {
                ...t,
                score: t.score + stats.score,
                correct: t.correct + stats.correct,
                skipped: t.skipped + stats.skipped,
                roundsPlayed: t.roundsPlayed + 1,
              }
            : t
        )
      );
    }

    // Record high score locally
    const hsEntry: HighScoreEntry = {
      id: `${Date.now()}`,
      name: currentTeam?.name || 'Solo Player',
      score: stats.score,
      accuracy: stats.accuracy,
      modeId: activeMode,
      duration: elapsedDuration,
      date: new Date().toLocaleDateString(),
    };
    setHighScores(addHighScore(hsEntry));

    setLastResult({
      teamId: currentTeam?.id,
      teamName: currentTeam?.name,
      modeId: activeMode,
      categoryNames: selectedCategoryNames,
      duration: elapsedDuration,
      ...stats,
      outcomes,
      timestamp: Date.now(),
    });
    setScreen('results');
  };

  const handleSaveCustomCategory = (data: CustomCategoryData) => {
    const next = [...customCategories, data];
    setCustomCategories(next);
    saveCustomCategories(next);
    setSelectedCategoryIds((prev) => [...new Set([...prev, data.category.id])]);
    audioEngine.playCorrect();
  };

  const handleDeleteCustomCategory = (id: CategoryId) => {
    const next = customCategories.filter((c) => c.category.id !== id);
    setCustomCategories(next);
    saveCustomCategories(next);
    setSelectedCategoryIds((prev) => prev.filter((x) => x !== id));
    audioEngine.playTap();
  };

  const isTeamSession = settings.teamMode !== 'solo';
  const nextTeam = isTeamSession && activeTeamIndex + 1 < teams.length ? teams[activeTeamIndex + 1] : undefined;

  return (
    <div className="bg-bollywood-canvas relative min-h-dvh w-full">
      <FloatingBackdrop />

      {screen === 'home' && (
        <HomeScreen
          categories={allCategories}
          cardCounts={cardCounts}
          highScores={highScores}
          soundEnabled={settings.soundEnabled}
          onToggleSound={toggleSound}
          onOpenSettings={() => setShowSettings(true)}
          onOpenHowToPlay={() => {
            audioEngine.playTap();
            setShowHowToPlay(true);
          }}
          onStartGame={() => {
            audioEngine.unlock();
            audioEngine.playTap();
            setActiveMode('classic');
            setScreen('categories');
          }}
          onSelectCategoryQuick={(catId) => {
            audioEngine.unlock();
            audioEngine.playTap();
            setActiveMode('classic');
            setSelectedCategoryIds([catId]);
            setScreen('setup');
          }}
          onSelectMode={handleSelectModeFromHome}
          onExploreCategories={() => {
            audioEngine.unlock();
            audioEngine.playTap();
            setActiveMode('classic');
            setScreen('categories');
          }}
        />
      )}

      {screen === 'categories' && (
        <CategorySelectScreen
          categories={allCategories}
          cardCounts={cardCounts}
          selectedIds={selectedCategoryIds}
          activeMode={activeMode}
          soundEnabled={settings.soundEnabled}
          onToggleSound={toggleSound}
          onOpenSettings={() => setShowSettings(true)}
          onBack={() => setScreen('home')}
          onToggleCategory={(id) => {
            audioEngine.playTap();
            setSelectedCategoryIds((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            );
          }}
          onSelectAll={() => {
            audioEngine.playTap();
            setSelectedCategoryIds(allCategories.map((c) => c.id));
          }}
          onClearAll={() => {
            audioEngine.playTap();
            setSelectedCategoryIds([]);
          }}
          onRandomMix={() => {
            audioEngine.playTap();
            setActiveMode('random-mix');
            setSelectedCategoryIds(allCategories.map((c) => c.id));
            setScreen('setup');
          }}
          onOpenCustomCreator={() => setShowCustomCreator(true)}
          onDeleteCustomCategory={handleDeleteCustomCategory}
          onProceed={() => {
            audioEngine.playTap();
            setScreen('setup');
          }}
        />
      )}

      {screen === 'setup' && (
        <GameSetupScreen
          modeId={activeMode}
          settings={settings}
          teams={teams}
          deckPreviewCount={previewDeck.length}
          selectedCategoryNames={selectedCategoryNames}
          onUpdateSettings={updateSettings}
          onUpdateTeams={setTeams}
          onChangeMode={(m) => {
            audioEngine.playTap();
            setActiveMode(m);
            if (m === 'rapid-fire') updateSettings({ duration: 30 });
          }}
          onBack={() => setScreen('categories')}
          onOpenSettings={() => setShowSettings(true)}
          onStartPlaying={() => {
            // Reset team scores only when starting a brand new session from setup
            if (settings.teamMode !== 'solo') {
              setTeams((prev) =>
                prev.map((t) => ({ ...t, score: 0, correct: 0, skipped: 0, roundsPlayed: 0 }))
              );
            }
            launchRound(0);
          }}
        />
      )}

      {screen === 'gameplay' && (
        <GameplayScreen
          key={roundNonce}
          deck={activeDeck}
          categoriesById={categoriesById}
          modeId={activeMode}
          settings={settings}
          activeTeam={isTeamSession ? teams[activeTeamIndex] : undefined}
          onFinishRound={handleFinishRound}
          onExit={() => setScreen('home')}
        />
      )}

      {screen === 'results' && lastResult && (
        <ResultsScreen
          result={lastResult}
          nextTeam={nextTeam}
          isTeamSession={isTeamSession}
          onPlayAgain={() => launchRound(isTeamSession ? 0 : 0)}
          onNextTeamTurn={() => launchRound(activeTeamIndex + 1)}
          onViewLeaderboard={() => setScreen('leaderboard')}
          onChangeCategory={() => setScreen('categories')}
          onBackHome={() => setScreen('home')}
        />
      )}

      {screen === 'leaderboard' && (
        <LeaderboardScreen
          teams={teams}
          onPlayAnotherRound={() => launchRound(0)}
          onRematchReset={() => {
            setTeams((prev) =>
              prev.map((t) => ({ ...t, score: 0, correct: 0, skipped: 0, roundsPlayed: 0 }))
            );
            launchRound(0);
          }}
          onChangeCategory={() => setScreen('categories')}
          onBackHome={() => setScreen('home')}
        />
      )}

      {/* Global Modals */}
      <HowToPlayModal open={showHowToPlay} onClose={() => setShowHowToPlay(false)} />
      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onUpdate={updateSettings}
        highScoreCount={highScores.length}
        seenCardCount={seenCardIds.length}
        onClearHighScores={() => {
          clearHighScores();
          setHighScores([]);
        }}
        onClearSeenCards={() => {
          clearSeenCardIds();
          setSeenCardIds([]);
        }}
      />
      <CustomCategoryModal
        open={showCustomCreator}
        onClose={() => setShowCustomCreator(false)}
        onSave={handleSaveCustomCategory}
      />
    </div>
  );
}

export default App;
