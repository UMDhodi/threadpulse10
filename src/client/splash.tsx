import './index.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThreadPulseLogo } from './components/ThreadPulseLogo';
import {
  getDailyPuzzle,
  getPuzzleNumber,
  getUtcDateKey,
} from '../shared/puzzles';

export const Splash = () => {
  const dateKey = getUtcDateKey();
  const puzzleNumber = getPuzzleNumber(dateKey);
  const previewPuzzle = getDailyPuzzle(dateKey);

  return (
    <div className="flex flex-col justify-between min-h-screen p-5 bg-[radial-gradient(circle_at_top,_#261c17_0%,_#141210_65%)] text-[#f5efe6] select-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ThreadPulseLogo size="sm" />
          <div>
            <p className="text-sm font-bold tracking-tight leading-none text-[#f5efe6]">
              ThreadPulse
            </p>
            <p className="text-[11px] text-[#a69c92] mt-0.5">
              Daily #{puzzleNumber} · {dateKey}
            </p>
          </div>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#1e1a17] border border-[#362f29] text-[#d6cdc3]">
          u/{context.username ?? 'redditor'}
        </span>
      </div>

      <div className="my-auto py-4 flex flex-col items-center text-center gap-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e85d2f]/15 border border-[#e85d2f]/35 text-[#f49b7a] text-xs font-semibold">
          <span>5 Clues</span>
          <span>•</span>
          <span>5 Guesses</span>
          <span>•</span>
          <span>1 Mystery Subreddit</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight max-w-md text-[#f5efe6]">
          Can you ID today&apos;s community from its{' '}
          <span className="text-[#e85d2f]">vibe &amp; threads</span>?
        </h1>

        <div className="w-full max-w-sm rounded-2xl bg-[#1e1a17]/95 border border-[#362f29] p-4 text-left shadow-xl">
          <div className="flex items-center justify-between text-xs text-[#a69c92] mb-2">
            <span className="font-semibold text-[#e6ddd2]">
              Clue 1 Preview
            </span>
            <span className="text-[#5ec291] font-semibold">
              ▲ {previewPuzzle.upvoteRatio}% Upvoted
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-md bg-[#27221d] border border-[#362f29] text-[#f5efe6] text-xs font-medium">
              {previewPuzzle.category}
            </span>
            <span className="text-2xl tracking-widest">
              {previewPuzzle.vibeEmojis.join(' ')}
            </span>
          </div>
        </div>

        <button
          className="mt-1 inline-flex items-center justify-center gap-2 bg-[#e85d2f] hover:bg-[#d14d22] active:scale-[0.98] text-[#fffaf5] font-bold text-base px-7 py-3 rounded-full shadow-lg shadow-[#e85d2f]/25 transition-all cursor-pointer"
          onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
        >
          <span>Play Today&apos;s Puzzle</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="text-center text-[11px] text-[#7c7369]">
        New puzzle daily at 00:00 UTC · Built for Reddit&apos;s Game of the Day
      </p>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
