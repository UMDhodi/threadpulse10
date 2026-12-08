import type { RevealedClues } from '../../shared/api';

type ClueStackProps = {
  clues: RevealedClues;
  guessCount: number;
  isFinished: boolean;
};

type LockedClueProps = {
  step: number;
  title: string;
  unlocksAt: number;
};

const LockedClue = ({ step, title, unlocksAt }: LockedClueProps) => (
  <div className="rounded-xl border border-dashed border-[#362f29] bg-[#1a1613]/70 px-4 py-3 flex items-center justify-between text-[#80776e]">
    <div className="flex items-center gap-2.5">
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#27221d] text-xs font-bold text-[#a69c92]">
        {step}
      </span>
      <span className="text-xs sm:text-sm font-medium">{title}</span>
    </div>
    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#27221d] text-[#a69c92]">
      Unlocks after guess #{unlocksAt}
    </span>
  </div>
);

export const ClueStack = ({ clues, guessCount, isFinished }: ClueStackProps) => {
  const showClue2 = Boolean(clues.postTitle);
  const showClue3 =
    (isFinished || guessCount >= 1) && Boolean(clues.topComment);
  const showClue4 =
    (isFinished || guessCount >= 2) && Boolean(clues.communityRuleOrJoke);
  const showClue5 =
    (isFinished || guessCount >= 3) && Boolean(clues.maskedHint);

  return (
    <div className="flex flex-col gap-2.5">
      {/* Clue 1: Always unlocked */}
      <div className="rounded-xl border border-[#362f29] bg-[#1e1a17] p-3.5 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#e85d2f]/20 text-[#e85d2f] text-xs font-bold">
              1
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#a69c92]">
              Vibe &amp; Upvote Ratio
            </span>
          </div>
          <span className="text-xs font-semibold text-[#5ec291]">
            ▲ {clues.upvoteRatio}% Upvoted
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="px-2.5 py-1 rounded-lg bg-[#27221d] border border-[#362f29] text-xs sm:text-sm font-semibold text-[#f5efe6]">
            {clues.category}
          </span>
          <span
            className="text-2xl tracking-widest select-none"
            aria-label="Community vibe emojis"
          >
            {clues.vibeEmojis.join(' ')}
          </span>
        </div>
      </div>

      {/* Clue 2: Top Post Flair & Title */}
      {showClue2 ? (
        <div className="rounded-xl border border-[#362f29] bg-[#1e1a17] p-3.5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#dda13b]/20 text-[#dda13b] text-xs font-bold">
                2
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#a69c92]">
                Hot Post Snippet
              </span>
            </div>
            {clues.flair ? (
              <span className="px-2 py-0.5 rounded-full bg-[#dda13b]/15 border border-[#dda13b]/35 text-[#ecc06b] text-[11px] font-semibold">
                {clues.flair}
              </span>
            ) : null}
          </div>
          <p className="text-sm sm:text-base font-semibold text-[#f5efe6] leading-snug">
            &ldquo;{clues.postTitle}&rdquo;
          </p>
        </div>
      ) : (
        <LockedClue step={2} title="Hot Post Flair & Title" unlocksAt={1} />
      )}

      {/* Clue 3: Top Comment Thread */}
      {showClue3 ? (
        <div className="rounded-xl border border-[#362f29] bg-[#1e1a17] p-3.5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#3b9b6d]/20 text-[#5ec291] text-xs font-bold">
              3
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#a69c92]">
              Top Comment Thread
            </span>
          </div>
          <div className="border-l-2 border-[#463d35] pl-3 flex flex-col gap-2">
            <p className="text-xs sm:text-sm text-[#e8dfd5] leading-relaxed">
              {clues.topComment}
            </p>
            {clues.topReply ? (
              <div className="border-l-2 border-[#e85d2f]/60 pl-3">
                <p className="text-xs text-[#a69c92] italic leading-relaxed">
                  {clues.topReply}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <LockedClue step={3} title="Top Comment Thread" unlocksAt={1} />
      )}

      {/* Clue 4: Community Lore / Rule */}
      {showClue4 ? (
        <div className="rounded-xl border border-[#362f29] bg-[#1e1a17] p-3.5 shadow-sm">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#c97b63]/20 text-[#e09882] text-xs font-bold">
              4
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#a69c92]">
              Sidebar Lore &amp; Inside Joke
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#f0dec9] leading-relaxed">
            {clues.communityRuleOrJoke}
          </p>
        </div>
      ) : (
        <LockedClue step={4} title="Sidebar Lore & Inside Joke" unlocksAt={2} />
      )}

      {/* Clue 5: Masked Name & Member Tier */}
      {showClue5 ? (
        <div className="rounded-xl border border-[#dda13b]/40 bg-[#282016] p-3.5 shadow-sm">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#e85d2f]/25 text-[#f49b7a] text-xs font-bold">
                5
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#ecc06b]">
                Final Hint
              </span>
            </div>
            {clues.memberTier ? (
              <span className="text-xs font-medium text-[#d6cdc3]">
                {clues.memberTier}
              </span>
            ) : null}
          </div>
          <p className="font-mono text-sm sm:text-base font-bold text-[#fffaf5] tracking-wide">
            {clues.maskedHint}
          </p>
        </div>
      ) : (
        <LockedClue step={5} title="Member Count & Letter Pattern" unlocksAt={3} />
      )}
    </div>
  );
};
