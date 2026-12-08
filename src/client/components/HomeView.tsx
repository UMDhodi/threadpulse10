import type { GameStateResponse } from '../../shared/api';
import { ThreadPulseLogo } from './ThreadPulseLogo';

type HomeViewProps = {
  state: GameStateResponse;
  submitting: boolean;
  onPlay: () => void;
  onReplay: () => Promise<void>;
  onOpenTutorial: () => void;
  onOpenStats: () => void;
};

export const HomeView = ({
  state,
  submitting,
  onPlay,
  onReplay,
  onOpenTutorial,
  onOpenStats,
}: HomeViewProps) => {
  const isFinished = state.status !== 'playing';
  const winPct =
    state.stats.gamesPlayed > 0
      ? Math.round((state.stats.gamesWon / state.stats.gamesPlayed) * 100)
      : 0;

  const statusLabel =
    state.status === 'won'
      ? `Solved in ${state.guesses.length}/${state.maxGuesses}`
      : state.status === 'lost'
        ? `Missed (${state.maxGuesses}/${state.maxGuesses})`
        : state.guesses.length > 0
          ? `In Progress (${state.guesses.length}/${state.maxGuesses})`
          : 'Ready to Play';

  return (
    <div className="flex-1 max-w-xl w-full mx-auto px-4 py-6 flex flex-col gap-5">
      <div className="rounded-2xl bg-[radial-gradient(circle_at_top_right,_#2e211a_0%,_#1e1a17_70%)] border border-[#362f29] p-5 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <ThreadPulseLogo size="md" />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#e85d2f]">
                Daily Puzzle #{state.puzzleNumber}
              </span>
              <h2 className="text-xl font-extrabold text-[#f5efe6] tracking-tight leading-tight">
                ThreadPulse
              </h2>
            </div>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#27221d] border border-[#362f29] text-[#f5efe6] font-semibold">
            {statusLabel}
          </span>
        </div>

        <p className="mt-1 text-sm text-[#c7bdb2] leading-relaxed">
          Guess today&apos;s mystery subreddit from its vibe, hot post, and
          comment threads in {state.maxGuesses} tries.
        </p>

        <div className="mt-4 rounded-xl bg-[#141210]/85 border border-[#362f29] p-3 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#a69c92] font-semibold">
              Today&apos;s Vibe Preview
            </p>
            <p className="text-sm font-bold text-[#f5efe6] mt-0.5">
              {state.clues.category} · ▲ {state.clues.upvoteRatio}%
            </p>
          </div>
          <span className="text-2xl tracking-widest">
            {state.clues.vibeEmojis.join(' ')}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onPlay}
            className="flex-1 min-w-[160px] py-3 px-5 rounded-xl bg-[#e85d2f] hover:bg-[#d14d22] text-[#fffaf5] font-bold text-sm shadow-lg shadow-[#e85d2f]/20 transition-colors cursor-pointer"
          >
            {isFinished
              ? 'View Today’s Board'
              : state.guesses.length > 0
                ? 'Resume Today’s Puzzle →'
                : 'Play Today’s Puzzle →'}
          </button>
          {state.guesses.length > 0 ? (
            <button
              type="button"
              disabled={submitting}
              onClick={() => void onReplay()}
              className="py-3 px-4 rounded-xl bg-[#27221d] hover:bg-[#332c26] border border-[#362f29] disabled:opacity-50 text-[#f5efe6] font-semibold text-sm transition-colors cursor-pointer"
            >
              {submitting ? '...' : '🔁 Replay'}
            </button>
          ) : null}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#1e1a17] border border-[#362f29] p-3 text-center">
          <p className="text-xl font-extrabold text-[#ecc06b]">
            🔥 {state.stats.currentStreak}
          </p>
          <p className="text-[11px] text-[#a69c92] mt-0.5">Current Streak</p>
        </div>
        <div className="rounded-xl bg-[#1e1a17] border border-[#362f29] p-3 text-center">
          <p className="text-xl font-extrabold text-[#f5efe6]">
            {state.stats.gamesPlayed}
          </p>
          <p className="text-[11px] text-[#a69c92] mt-0.5">Games Played</p>
        </div>
        <div className="rounded-xl bg-[#1e1a17] border border-[#362f29] p-3 text-center">
          <p className="text-xl font-extrabold text-[#5ec291]">{winPct}%</p>
          <p className="text-[11px] text-[#a69c92] mt-0.5">Win Rate</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onOpenTutorial}
          className="py-3 px-4 rounded-xl bg-[#1e1a17] hover:bg-[#27221d] border border-[#362f29] text-sm font-semibold text-[#f5efe6] transition-colors cursor-pointer"
        >
          📖 How to Play
        </button>
        <button
          type="button"
          onClick={onOpenStats}
          className="py-3 px-4 rounded-xl bg-[#1e1a17] hover:bg-[#27221d] border border-[#362f29] text-sm font-semibold text-[#f5efe6] transition-colors cursor-pointer"
        >
          📊 Community Pulse
        </button>
      </div>
    </div>
  );
};
