import { navigateTo, showToast } from '@devvit/web/client';
import type { GameSolution, GameStatus, GuessResult } from '../../shared/api';

type ShareResultCardProps = {
  puzzleNumber: number;
  status: GameStatus;
  guesses: GuessResult[];
  maxGuesses: number;
  streak: number;
  solution: GameSolution;
  submitting: boolean;
  onReplay: () => Promise<void>;
  onOpenStats: () => void;
};

const buildEmojiRow = (guesses: GuessResult[], maxGuesses: number): string => {
  const squares: string[] = [];
  for (let i = 0; i < maxGuesses; i++) {
    const g = guesses[i];
    if (!g) {
      squares.push('⬜');
    } else if (g.matched) {
      squares.push('🟩');
    } else if (g.categoryMatch) {
      squares.push('🟨');
    } else {
      squares.push('⬛');
    }
  }
  return squares.join('');
};

export const ShareResultCard = ({
  puzzleNumber,
  status,
  guesses,
  maxGuesses,
  streak,
  solution,
  submitting,
  onReplay,
  onOpenStats,
}: ShareResultCardProps) => {
  const won = status === 'won';
  const scoreLabel = won ? `${guesses.length}/${maxGuesses}` : `X/${maxGuesses}`;
  const emojiRow = buildEmojiRow(guesses, maxGuesses);

  const handleCopyShare = async () => {
    const shareText = [
      `ThreadPulse #${puzzleNumber} 🧵 ${scoreLabel}`,
      emojiRow,
      streak > 0 ? `🔥 Streak: ${streak}` : 'Played on Reddit',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Copied result grid to clipboard!');
    } catch {
      showToast('Copy failed — screenshot your grid to share!');
    }
  };

  return (
    <div
      className={`rounded-2xl border p-4 shadow-lg ${
        won
          ? 'bg-[#1a2e23] border-[#3b9b6d]/50'
          : 'bg-[#2e1b18] border-[#c4441d]/50'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#d6cdc3]">
            {won ? `Solved in ${scoreLabel}!` : 'Out of guesses!'}
          </p>
          <button
            type="button"
            onClick={() =>
              navigateTo(`https://www.reddit.com/r/${solution.subreddit}`)
            }
            className="mt-0.5 text-lg sm:text-xl font-extrabold text-[#fffaf5] hover:text-[#e85d2f] transition-colors cursor-pointer text-left"
          >
            r/{solution.subreddit} ↗
          </button>
        </div>
        <div className="text-right">
          <div className="text-lg tracking-widest select-all">{emojiRow}</div>
          <p className="text-[11px] text-[#a69c92] mt-0.5">
            Next puzzle at 00:00 UTC
          </p>
        </div>
      </div>

      <p className="mt-2.5 text-xs sm:text-sm text-[#e8dfd5] leading-relaxed">
        {solution.funFact}
      </p>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void handleCopyShare()}
          className="flex-1 min-w-[140px] px-4 py-2 rounded-xl bg-[#e85d2f] hover:bg-[#d14d22] text-[#fffaf5] font-bold text-sm transition-colors cursor-pointer"
        >
          Copy Share Grid
        </button>
        <button
          type="button"
          disabled={submitting}
          onClick={() => void onReplay()}
          className="px-4 py-2 rounded-xl bg-[#27221d] hover:bg-[#332c26] border border-[#362f29] disabled:opacity-50 text-[#f5efe6] font-semibold text-sm transition-colors cursor-pointer"
        >
          {submitting ? '...' : '🔁 Replay'}
        </button>
        <button
          type="button"
          onClick={onOpenStats}
          className="px-4 py-2 rounded-xl bg-[#27221d] hover:bg-[#332c26] border border-[#362f29] text-[#f5efe6] font-semibold text-sm transition-colors cursor-pointer"
        >
          Stats
        </button>
      </div>
    </div>
  );
};
