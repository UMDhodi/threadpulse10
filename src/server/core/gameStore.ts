import { redis } from '@devvit/web/server';
import type {
  CommunityPulse,
  GameSolution,
  GameStateResponse,
  GameStatus,
  GuessResult,
  RevealedClues,
  UserStats,
} from '../../shared/api';
import {
  evaluateGuess,
  getDailyCandidates,
  getDailyPuzzle,
  getMaskedSubredditHint,
  getPuzzleNumber,
  getUtcDateKey,
  MAX_GUESSES,
  normalizeGuess,
  type PuzzleEntry,
} from '../../shared/puzzles';

type StoredDailyGame = {
  status: GameStatus;
  guesses: GuessResult[];
};

type StoredUserStats = UserStats & {
  lastWonDateKey: string | null;
};

type RecentSolver = {
  username: string;
  attempts: number;
};

const DEFAULT_STATS: StoredUserStats = {
  currentStreak: 0,
  maxStreak: 0,
  gamesPlayed: 0,
  gamesWon: 0,
  distribution: [0, 0, 0, 0, 0],
  lastWonDateKey: null,
};

const getPreviousUtcDateKey = (dateKey: string): string => {
  const parts = dateKey.split('-').map((n) => Number.parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return dateKey;
  }
  const [year, month, day] = parts;
  if (year === undefined || month === undefined || day === undefined) {
    return dateKey;
  }
  const prev = new Date(Date.UTC(year, month - 1, day - 1));
  return getUtcDateKey(prev);
};

const VALID_CATEGORIES: ReadonlySet<string> = new Set([
  'Hobbies & Craft',
  'Tech & Code',
  'Mind & Ideas',
  'Food & Drink',
  'Gaming & Geek',
  'Visuals & Design',
  'Wholesome & Weird',
  'Science & History',
]);

const toSubredditCategory = (
  value: unknown
): GuessResult['guessedCategory'] => {
  if (typeof value !== 'string' || !VALID_CATEGORIES.has(value)) {
    return null;
  }
  switch (value) {
    case 'Hobbies & Craft':
    case 'Tech & Code':
    case 'Mind & Ideas':
    case 'Food & Drink':
    case 'Gaming & Geek':
    case 'Visuals & Design':
    case 'Wholesome & Weird':
    case 'Science & History':
      return value;
    default:
      return null;
  }
};

const getProp = (obj: object, key: string): unknown => {
  if (key in obj) {
    return Object.getOwnPropertyDescriptor(obj, key)?.value;
  }
  return undefined;
};

const parseDailyGame = (raw: string | undefined): StoredDailyGame => {
  if (!raw) {
    return { status: 'playing', guesses: [] };
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'status' in parsed &&
      'guesses' in parsed &&
      Array.isArray(parsed.guesses) &&
      (parsed.status === 'playing' ||
        parsed.status === 'won' ||
        parsed.status === 'lost')
    ) {
      const validGuesses: GuessResult[] = [];
      for (const item of parsed.guesses) {
        if (
          typeof item === 'object' &&
          item !== null &&
          'guess' in item &&
          typeof item.guess === 'string' &&
          'matched' in item &&
          typeof item.matched === 'boolean' &&
          'categoryMatch' in item &&
          typeof item.categoryMatch === 'boolean'
        ) {
          const rawCat = 'guessedCategory' in item ? item.guessedCategory : null;
          validGuesses.push({
            guess: item.guess,
            matched: item.matched,
            categoryMatch: item.categoryMatch,
            guessedCategory: toSubredditCategory(rawCat),
          });
        }
      }
      return {
        status: parsed.status,
        guesses: validGuesses,
      };
    }
  } catch {
    // Fallback to clean state if stored JSON is malformed
  }
  return { status: 'playing', guesses: [] };
};

const parseUserStats = (raw: string | undefined): StoredUserStats => {
  if (!raw) {
    return { ...DEFAULT_STATS, distribution: [0, 0, 0, 0, 0] };
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'object' && parsed !== null) {
      const distProp = getProp(parsed, 'distribution');
      const distRaw = Array.isArray(distProp) ? distProp : [];
      const distribution: [number, number, number, number, number] = [
        typeof distRaw[0] === 'number' ? distRaw[0] : 0,
        typeof distRaw[1] === 'number' ? distRaw[1] : 0,
        typeof distRaw[2] === 'number' ? distRaw[2] : 0,
        typeof distRaw[3] === 'number' ? distRaw[3] : 0,
        typeof distRaw[4] === 'number' ? distRaw[4] : 0,
      ];
      const currentStreak = getProp(parsed, 'currentStreak');
      const maxStreak = getProp(parsed, 'maxStreak');
      const gamesPlayed = getProp(parsed, 'gamesPlayed');
      const gamesWon = getProp(parsed, 'gamesWon');
      const lastWonDateKey = getProp(parsed, 'lastWonDateKey');
      return {
        currentStreak: typeof currentStreak === 'number' ? currentStreak : 0,
        maxStreak: typeof maxStreak === 'number' ? maxStreak : 0,
        gamesPlayed: typeof gamesPlayed === 'number' ? gamesPlayed : 0,
        gamesWon: typeof gamesWon === 'number' ? gamesWon : 0,
        distribution,
        lastWonDateKey:
          typeof lastWonDateKey === 'string' ? lastWonDateKey : null,
      };
    }
  } catch {
    // Ignore malformed JSON
  }
  return { ...DEFAULT_STATS, distribution: [0, 0, 0, 0, 0] };
};

const parseRecentSolvers = (raw: string | undefined): RecentSolver[] => {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const result: RecentSolver[] = [];
    for (const item of parsed) {
      if (
        typeof item === 'object' &&
        item !== null &&
        'username' in item &&
        typeof item.username === 'string' &&
        'attempts' in item &&
        typeof item.attempts === 'number'
      ) {
        result.push({ username: item.username, attempts: item.attempts });
      }
    }
    return result;
  } catch {
    return [];
  }
};

const buildClues = (
  puzzle: PuzzleEntry,
  guessCount: number,
  isFinished: boolean
): RevealedClues => {
  const clues: RevealedClues = {
    category: puzzle.category,
    upvoteRatio: puzzle.upvoteRatio,
    vibeEmojis: puzzle.vibeEmojis,
    flair: puzzle.flair,
    postTitle: puzzle.postTitle,
  };

  if (isFinished || guessCount >= 1) {
    clues.topComment = puzzle.topComment;
    clues.topReply = puzzle.topReply;
  }
  if (isFinished || guessCount >= 2) {
    clues.communityRuleOrJoke = puzzle.communityRuleOrJoke;
  }
  if (isFinished || guessCount >= 3) {
    clues.memberTier = puzzle.memberTier;
    clues.maskedHint = getMaskedSubredditHint(puzzle.subreddit);
  }

  return clues;
};

const getEffectiveStreak = (
  stats: StoredUserStats,
  todayKey: string
): number => {
  if (!stats.lastWonDateKey) return 0;
  const yesterdayKey = getPreviousUtcDateKey(todayKey);
  if (
    stats.lastWonDateKey === todayKey ||
    stats.lastWonDateKey === yesterdayKey
  ) {
    return stats.currentStreak;
  }
  return 0;
};

const getCommunityPulse = async (dateKey: string): Promise<CommunityPulse> => {
  const [playersRaw, solversRaw, recentRaw] = await Promise.all([
    redis.get(`tp:pulse:${dateKey}:players`),
    redis.get(`tp:pulse:${dateKey}:solvers`),
    redis.get(`tp:pulse:${dateKey}:recent`),
  ]);

  const totalPlayersToday = playersRaw ? Number.parseInt(playersRaw, 10) : 0;
  const totalSolversToday = solversRaw ? Number.parseInt(solversRaw, 10) : 0;
  const solveRatePercent =
    totalPlayersToday > 0
      ? Math.round((totalSolversToday / totalPlayersToday) * 100)
      : 0;

  return {
    totalPlayersToday: Number.isNaN(totalPlayersToday) ? 0 : totalPlayersToday,
    totalSolversToday: Number.isNaN(totalSolversToday) ? 0 : totalSolversToday,
    solveRatePercent,
    recentSolvers: parseRecentSolvers(recentRaw),
  };
};

export const getGameState = async (params: {
  postId: string;
  userId: string;
  username: string;
}): Promise<GameStateResponse> => {
  const dateKey = getUtcDateKey();
  const puzzle = getDailyPuzzle(dateKey);

  const [gameRaw, statsRaw, community] = await Promise.all([
    redis.get(`tp:game:${dateKey}:${params.userId}`),
    redis.get(`tp:stats:${params.userId}`),
    getCommunityPulse(dateKey),
  ]);

  const game = parseDailyGame(gameRaw);
  const storedStats = parseUserStats(statsRaw);
  const isFinished = game.status !== 'playing';

  const solution: GameSolution | undefined = isFinished
    ? { subreddit: puzzle.subreddit, funFact: puzzle.funFact }
    : undefined;

  return {
    type: 'game_state',
    postId: params.postId,
    username: params.username,
    dateKey,
    puzzleNumber: getPuzzleNumber(dateKey),
    maxGuesses: MAX_GUESSES,
    status: game.status,
    candidates: getDailyCandidates(dateKey),
    guesses: game.guesses,
    clues: buildClues(puzzle, game.guesses.length, isFinished),
    stats: {
      currentStreak: getEffectiveStreak(storedStats, dateKey),
      maxStreak: storedStats.maxStreak,
      gamesPlayed: storedStats.gamesPlayed,
      gamesWon: storedStats.gamesWon,
      distribution: storedStats.distribution,
    },
    community,
    ...(solution ? { solution } : {}),
  };
};

export const submitGuess = async (params: {
  postId: string;
  userId: string;
  username: string;
  rawGuess: string;
}): Promise<GameStateResponse> => {
  const dateKey = getUtcDateKey();
  const puzzle = getDailyPuzzle(dateKey);
  const gameKey = `tp:game:${dateKey}:${params.userId}`;
  const statsKey = `tp:stats:${params.userId}`;

  const [gameRaw, statsRaw] = await Promise.all([
    redis.get(gameKey),
    redis.get(statsKey),
  ]);

  const game = parseDailyGame(gameRaw);
  const storedStats = parseUserStats(statsRaw);

  if (game.status !== 'playing') {
    return getGameState(params);
  }

  const normalizedInput = normalizeGuess(params.rawGuess);
  if (!normalizedInput) {
    return getGameState(params);
  }

  const alreadyGuessed = game.guesses.some(
    (g) => normalizeGuess(g.guess) === normalizedInput
  );
  if (alreadyGuessed) {
    return getGameState(params);
  }

  const isFirstGuessToday = game.guesses.length === 0;
  const evaluation = evaluateGuess(params.rawGuess, puzzle);

  const nextGuesses: GuessResult[] = [
    ...game.guesses,
    {
      guess: evaluation.normalizedDisplay,
      matched: evaluation.matched,
      categoryMatch: evaluation.categoryMatch,
      guessedCategory: evaluation.guessedCategory,
    },
  ];

  let nextStatus: GameStatus = 'playing';
  if (evaluation.matched) {
    nextStatus = 'won';
  } else if (nextGuesses.length >= MAX_GUESSES) {
    nextStatus = 'lost';
  }

  const nextGame: StoredDailyGame = {
    status: nextStatus,
    guesses: nextGuesses,
  };

  const writes: Array<Promise<unknown>> = [
    redis.set(gameKey, JSON.stringify(nextGame)),
  ];

  if (isFirstGuessToday) {
    writes.push(redis.incrBy(`tp:pulse:${dateKey}:players`, 1));
  }

  if (nextStatus !== 'playing') {
    const yesterdayKey = getPreviousUtcDateKey(dateKey);
    const nextStats: StoredUserStats = {
      ...storedStats,
      gamesPlayed: storedStats.gamesPlayed + 1,
      distribution: [...storedStats.distribution],
    };

    if (nextStatus === 'won') {
      const attemptIndex = nextGuesses.length - 1;
      if (attemptIndex >= 0 && attemptIndex < 5) {
        const currentVal = nextStats.distribution[attemptIndex] ?? 0;
        nextStats.distribution[attemptIndex] = currentVal + 1;
      }
      const continuesStreak = storedStats.lastWonDateKey === yesterdayKey;
      nextStats.currentStreak = continuesStreak
        ? storedStats.currentStreak + 1
        : 1;
      nextStats.maxStreak = Math.max(
        nextStats.maxStreak,
        nextStats.currentStreak
      );
      nextStats.gamesWon = storedStats.gamesWon + 1;
      nextStats.lastWonDateKey = dateKey;

      writes.push(redis.incrBy(`tp:pulse:${dateKey}:solvers`, 1));

      const recentKey = `tp:pulse:${dateKey}:recent`;
      const existingRecent = parseRecentSolvers(await redis.get(recentKey));
      const updatedRecent: RecentSolver[] = [
        { username: params.username, attempts: nextGuesses.length },
        ...existingRecent.filter((r) => r.username !== params.username),
      ].slice(0, 8);
      writes.push(redis.set(recentKey, JSON.stringify(updatedRecent)));
    } else {
      nextStats.currentStreak = 0;
    }

    writes.push(redis.set(statsKey, JSON.stringify(nextStats)));
  }

  await Promise.all(writes);
  return getGameState(params);
};

export const resetDailyGame = async (params: {
  postId: string;
  userId: string;
  username: string;
}): Promise<GameStateResponse> => {
  const dateKey = getUtcDateKey();
  const gameKey = `tp:game:${dateKey}:${params.userId}`;
  await redis.del(gameKey);
  return getGameState(params);
};
