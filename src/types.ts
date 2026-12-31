export type CategoryId =
  | 'actors'
  | 'characters'
  | 'objects'
  | 'fruits'
  | 'dryfruits'
  | 'beauty'
  | `custom-${string}`;

export type Difficulty = 'easy' | 'medium' | 'hard' | 'all';

export type BollywoodEra = 'all' | '90s' | '2000s' | 'new';

export type GameModeId =
  | 'classic'
  | 'random-mix'
  | 'bollywood-special'
  | 'guess-the-movie'
  | 'eras-bollywood'
  | 'family-fun'
  | 'rapid-fire'
  | 'custom';

export type ScreenId =
  | 'home'
  | 'categories'
  | 'setup'
  | 'gameplay'
  | 'results'
  | 'leaderboard';

export type TeamMode = 'solo' | 'two-teams' | 'multi-team';

export interface GameCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  thumbnail: string;
  emoji: string;
  gradient: string;
  accentColor: string;
  cardBg: string;
  isCustom?: boolean;
}

export interface GameCard {
  id: string;
  categoryId: CategoryId;
  label: string;
  /** For Bollywood Characters */
  movie?: string;
  /** Actor portraying the character */
  actor?: string;
  /** Sub-group label e.g. 'Actor', 'Actress', 'Classic', 'Popular', 'Comedy' */
  sublabel?: string;
  /** Era tag(s) for 90s / 2000s / New Bollywood mode */
  eras?: Exclude<BollywoodEra, 'all'>[];
  difficulty: Exclude<Difficulty, 'all'>;
  hints: string[];
  emoji: string;
  /** Optional explicit image URL (for custom cards or overrides) */
  imageUrl?: string;
}

export interface GameModeInfo {
  id: GameModeId;
  name: string;
  tagline: string;
  description: string;
  emoji: string;
  gradient: string;
  badge?: string;
}

export interface GameSettings {
  duration: number; // 30, 60, 90, 120 (or 30/45 for Rapid Fire)
  difficulty: Difficulty;
  era: BollywoodEra;
  teamMode: TeamMode;
  soundEnabled: boolean;
  musicEnabled: boolean;
  allowSkip: boolean;
  randomize: boolean;
  avoidRepeats: boolean;
  tiltEnabled: boolean;
  showHints: boolean;
  tiltSensitivity: number; // 18..40 degrees
}

export interface Team {
  id: string;
  name: string;
  color: string;
  emoji: string;
  score: number;
  correct: number;
  skipped: number;
  roundsPlayed: number;
}

export interface CardOutcome {
  card: GameCard;
  displayLabel: string;
  displaySublabel?: string;
  status: 'correct' | 'skipped';
}

export interface RoundResult {
  teamId?: string;
  teamName?: string;
  modeId: GameModeId;
  categoryNames: string[];
  duration: number;
  score: number;
  correct: number;
  skipped: number;
  totalAttempted: number;
  accuracy: number;
  outcomes: CardOutcome[];
  timestamp: number;
}

export interface HighScoreEntry {
  id: string;
  name: string;
  score: number;
  accuracy: number;
  modeId: GameModeId;
  duration: number;
  date: string;
}

export interface CustomCategoryData {
  category: GameCategory;
  cards: GameCard[];
}
