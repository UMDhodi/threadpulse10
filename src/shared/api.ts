import type { SubredditCategory } from './puzzles';

export type GameStatus = 'playing' | 'won' | 'lost';

export type GuessResult = {
  guess: string;
  matched: boolean;
  categoryMatch: boolean;
  guessedCategory: SubredditCategory | null;
};

export type RevealedClues = {
  // Clue 1 (always visible)
  category: SubredditCategory;
  upvoteRatio: number;
  vibeEmojis: [string, string, string];
  // Clue 2 (unlocked after 1st wrong guess or game end)
  flair?: string;
  postTitle?: string;
  // Clue 3 (unlocked after 2nd wrong guess or game end)
  topComment?: string;
  topReply?: string;
  // Clue 4 (unlocked after 3rd wrong guess or game end)
  communityRuleOrJoke?: string;
  // Clue 5 (unlocked after 4th wrong guess or game end)
  memberTier?: string;
  maskedHint?: string;
};

export type UserStats = {
  currentStreak: number;
  maxStreak: number;
  gamesPlayed: number;
  gamesWon: number;
  distribution: [number, number, number, number, number];
};

export type CommunityPulse = {
  totalPlayersToday: number;
  totalSolversToday: number;
  solveRatePercent: number;
  recentSolvers: Array<{
    username: string;
    attempts: number;
  }>;
};

export type GameSolution = {
  subreddit: string;
  funFact: string;
};

export type GameStateResponse = {
  type: 'game_state';
  postId: string;
  username: string;
  dateKey: string;
  puzzleNumber: number;
  maxGuesses: number;
  status: GameStatus;
  candidates: string[];
  guesses: GuessResult[];
  clues: RevealedClues;
  stats: UserStats;
  community: CommunityPulse;
  solution?: GameSolution;
};

export type ErrorResponse = {
  status: 'error';
  message: string;
};
