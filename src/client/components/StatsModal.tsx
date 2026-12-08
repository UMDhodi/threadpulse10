import type { CommunityPulse, UserStats } from '../../shared/api';

type StatsModalProps = {
  open: boolean;
  onClose: () => void;
  stats: UserStats;
  community: CommunityPulse;
  puzzleNumber: number;
};

export const StatsModal = ({
  open,
  onClose,
  stats,
  community,
  puzzleNumber,
}: StatsModalProps) => {
  if (!open) return null;

  const winPct =
    stats.gamesPlayed > 0
      ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
      : 0;
  const maxDist = Math.max(1, ...stats.distribution);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#1e1a17] border border-[#362f29] p-5 text-[#f5efe6] shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold">
            Stats &amp; Community Pulse
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#27221d] hover:bg-[#332c26] text-[#c7bdb2] flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Personal Stats */}
        <div className="grid grid-cols-4 gap-2 mb-5">
          <div className="rounded-xl bg-[#27221d] p-2.5 text-center">
            <p className="text-xl font-extrabold">{stats.gamesPlayed}</p>
            <p className="text-[11px] text-[#a69c92]">Played</p>
          </div>
          <div className="rounded-xl bg-[#27221d] p-2.5 text-center">
            <p className="text-xl font-extrabold">{winPct}%</p>
            <p className="text-[11px] text-[#a69c92]">Win Rate</p>
          </div>
          <div className="rounded-xl bg-[#27221d] p-2.5 text-center">
            <p className="text-xl font-extrabold text-[#ecc06b]">
              {stats.currentStreak}
            </p>
            <p className="text-[11px] text-[#a69c92]">Streak</p>
          </div>
          <div className="rounded-xl bg-[#27221d] p-2.5 text-center">
            <p className="text-xl font-extrabold">{stats.maxStreak}</p>
            <p className="text-[11px] text-[#a69c92]">Best</p>
          </div>
        </div>

        {/* Guess Distribution */}
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#a69c92] mb-2">
            Guess Distribution
          </p>
          <div className="flex flex-col gap-1.5">
            {stats.distribution.map((count, idx) => {
              const widthPct = Math.max(8, Math.round((count / maxDist) * 100));
              return (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  <span className="w-3 font-bold text-[#d6cdc3]">
                    {idx + 1}
                  </span>
                  <div className="flex-1 bg-[#27221d] rounded overflow-hidden">
                    <div
                      className="bg-[#e85d2f] text-[#fffaf5] font-bold px-2 py-0.5 text-right rounded"
                      style={{ width: `${count === 0 ? 8 : widthPct}%` }}
                    >
                      {count}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Community Pulse */}
        <div className="rounded-xl bg-[#141210]/80 border border-[#362f29] p-3.5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#e8dfd5]">
              Today&apos;s Pulse (#{puzzleNumber})
            </p>
            <span className="text-xs text-[#5ec291] font-semibold">
              {community.solveRatePercent}% solved
            </span>
          </div>
          <p className="text-xs text-[#a69c92] mb-2.5">
            {community.totalPlayersToday} Redditors played today ·{' '}
            {community.totalSolversToday} solved
          </p>

          {community.recentSolvers.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {community.recentSolvers.map((solver) => (
                <span
                  key={solver.username}
                  className="text-[11px] px-2 py-0.5 rounded-full bg-[#1e1a17] border border-[#362f29] text-[#f5efe6]"
                >
                  u/{solver.username} · {solver.attempts}/5
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#80776e] italic">
              Be the first to solve today&apos;s puzzle!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
