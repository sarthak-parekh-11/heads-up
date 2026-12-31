import type { CustomCategoryData, GameSettings, HighScoreEntry } from '../types';

const KEYS = {
  SETTINGS: 'headsup_bollywood_settings_v1',
  HIGH_SCORES: 'headsup_bollywood_highscores_v1',
  SEEN_CARDS: 'headsup_bollywood_seen_cards_v1',
  CUSTOM_CATS: 'headsup_bollywood_custom_cats_v1',
};

export const DEFAULT_SETTINGS: GameSettings = {
  duration: 60,
  difficulty: 'all',
  era: 'all',
  teamMode: 'solo',
  soundEnabled: true,
  musicEnabled: false,
  allowSkip: true,
  randomize: true,
  avoidRepeats: true,
  tiltEnabled: true,
  showHints: true,
  tiltSensitivity: 26,
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota or private mode - ignore gracefully
  }
}

export function loadSettings(): GameSettings {
  return { ...DEFAULT_SETTINGS, ...safeRead<Partial<GameSettings>>(KEYS.SETTINGS, {}) };
}

export function saveSettings(settings: GameSettings) {
  safeWrite(KEYS.SETTINGS, settings);
}

export function loadHighScores(): HighScoreEntry[] {
  return safeRead<HighScoreEntry[]>(KEYS.HIGH_SCORES, []);
}

export function addHighScore(entry: HighScoreEntry): HighScoreEntry[] {
  const existing = loadHighScores();
  const updated = [...existing, entry]
    .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
    .slice(0, 15);
  safeWrite(KEYS.HIGH_SCORES, updated);
  return updated;
}

export function clearHighScores() {
  safeWrite(KEYS.HIGH_SCORES, []);
}

export function loadSeenCardIds(): string[] {
  return safeRead<string[]>(KEYS.SEEN_CARDS, []);
}

export function addSeenCardIds(ids: string[]) {
  const current = new Set(loadSeenCardIds());
  ids.forEach((id) => current.add(id));
  // Keep history bounded so decks eventually refresh naturally
  const arr = [...current].slice(-250);
  safeWrite(KEYS.SEEN_CARDS, arr);
}

export function clearSeenCardIds() {
  safeWrite(KEYS.SEEN_CARDS, []);
}

export function loadCustomCategories(): CustomCategoryData[] {
  return safeRead<CustomCategoryData[]>(KEYS.CUSTOM_CATS, []);
}

export function saveCustomCategories(items: CustomCategoryData[]) {
  safeWrite(KEYS.CUSTOM_CATS, items);
}
