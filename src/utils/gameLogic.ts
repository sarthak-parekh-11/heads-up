import type { CardOutcome, CategoryId, GameCard, GameModeId, GameSettings } from '../types';

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildDeck(
  allCards: GameCard[],
  selectedCategories: CategoryId[],
  modeId: GameModeId,
  settings: GameSettings,
  seenIds: string[]
): GameCard[] {
  let pool: GameCard[] = [];

  if (modeId === 'random-mix') {
    pool = [...allCards];
  } else if (modeId === 'bollywood-special') {
    pool = allCards.filter((c) => c.categoryId === 'actors' || c.categoryId === 'characters');
  } else if (modeId === 'guess-the-movie') {
    // Only cards with movies
    pool = allCards.filter((c) => c.categoryId === 'characters' && Boolean(c.movie));
  } else if (modeId === 'eras-bollywood') {
    pool = allCards.filter((c) => c.categoryId === 'actors' || c.categoryId === 'characters');
    if (settings.era !== 'all') {
      const eraFiltered = pool.filter((c) => c.eras?.includes(settings.era as '90s' | '2000s' | 'new'));
      if (eraFiltered.length > 0) pool = eraFiltered;
    }
  } else if (modeId === 'family-fun') {
    pool = allCards.filter(
      (c) =>
        c.categoryId === 'fruits' ||
        c.categoryId === 'dryfruits' ||
        c.categoryId === 'objects' ||
        ((c.categoryId === 'actors' || c.categoryId === 'characters') && c.difficulty === 'easy')
    );
  } else if (modeId === 'custom') {
    pool = allCards.filter(
      (c) =>
        selectedCategories.length > 0
          ? selectedCategories.includes(c.categoryId)
          : String(c.categoryId).startsWith('custom-')
    );
  } else {
    // classic or rapid-fire uses selected categories
    pool =
      selectedCategories.length > 0
        ? allCards.filter((c) => selectedCategories.includes(c.categoryId))
        : [...allCards];
  }

  // Difficulty filter (keep graceful fallback if filtered set is too small)
  if (settings.difficulty !== 'all' && modeId !== 'family-fun') {
    const diffFiltered = pool.filter((c) => c.difficulty === settings.difficulty);
    if (diffFiltered.length >= 6) {
      pool = diffFiltered;
    }
  }

  // Avoid repeating previously displayed cards
  if (settings.avoidRepeats && seenIds.length > 0) {
    const seenSet = new Set(seenIds);
    const unseen = pool.filter((c) => !seenSet.has(c.id));
    if (unseen.length >= 6) {
      pool = unseen;
    }
  }

  return settings.randomize ? shuffleArray(pool) : pool;
}

export function getCardDisplay(card: GameCard, modeId: GameModeId): {
  title: string;
  subtitle?: string;
  clueLine?: string;
} {
  if (modeId === 'guess-the-movie' && card.movie) {
    return {
      title: card.movie,
      subtitle: `Character: ${card.label}`,
      clueLine: card.actor ? `Played by ${card.actor}` : undefined,
    };
  }

  if (card.categoryId === 'characters' && card.movie) {
    return {
      title: card.label,
      subtitle: card.movie,
      clueLine: card.actor ? `Played by ${card.actor}` : undefined,
    };
  }

  return {
    title: card.label,
    subtitle: card.sublabel,
  };
}

export function getCongratsMessage(score: number, accuracy: number): {
  title: string;
  subtitle: string;
  badge: string;
} {
  if (score >= 12 || (score >= 8 && accuracy >= 85)) {
    return {
      title: "You're a Bollywood Superstar!",
      subtitle: 'Blockbuster performance — give yourself a standing ovation!',
      badge: '🏆 BLOCKBUSTER HIT',
    };
  }
  if (score >= 7 && accuracy >= 65) {
    return {
      title: 'What a Guessing Machine!',
      subtitle: 'The ultimate party champion energy right here!',
      badge: '🔥 SUPERHIT',
    };
  }
  if (score >= 4) {
    return {
      title: 'You Know Your Bollywood!',
      subtitle: 'Awesome vibe! One more round to smash your high score!',
      badge: '⭐ HIT SHOW',
    };
  }
  return {
    title: 'Housefull of Laughter!',
    subtitle: 'Blame the clue-givers and jump straight into round two!',
    badge: '🎬 ENCORE TIME',
  };
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return mins > 0 ? `${mins}:${rem.toString().padStart(2, '0')}` : `${rem}s`;
}

export function calculateOutcomeStats(outcomes: CardOutcome[]) {
  const correct = outcomes.filter((o) => o.status === 'correct').length;
  const skipped = outcomes.filter((o) => o.status === 'skipped').length;
  const totalAttempted = correct + skipped;
  const accuracy = totalAttempted > 0 ? Math.round((correct / totalAttempted) * 100) : 0;
  return { correct, skipped, totalAttempted, accuracy, score: correct };
}
