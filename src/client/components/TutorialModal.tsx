import { useState } from 'react';

type TutorialModalProps = {
  open: boolean;
  onClose: () => void;
};

const STEPS = [
  {
    badge: 'Step 1 of 3',
    emoji: '🔍',
    title: 'Read the Reddit Clues',
    description:
      'Every day features 1 mystery subreddit. You start with 2 clues (Community Vibe + Hot Post). Each wrong guess unlocks another clue—up to 5 total!',
  },
  {
    badge: 'Step 2 of 3',
    emoji: '👆',
    title: 'Tap a Suspect or Type',
    description:
      'Pick from the 8 Quick-Pick Suspect chips below the search bar—or type any r/subreddit name you think fits the clues. You have 5 guesses.',
  },
  {
    badge: 'Step 3 of 3',
    emoji: '🟩',
    title: 'Use Color Feedback',
    description:
      '🟩 Exact Match wins the day! 🟨 Same Category means you are in the right neighborhood. ⬛ Different Vibe rules out that category.',
  },
];

export const TutorialModal = ({ open, onClose }: TutorialModalProps) => {
  const [stepIndex, setStepIndex] = useState(0);

  if (!open) return null;

  const current = STEPS[stepIndex] ?? STEPS[0]!;
  const isLast = stepIndex === STEPS.length - 1;

  const handleClose = () => {
    setStepIndex(0);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#1e1a17] border border-[#362f29] p-5 text-[#f5efe6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#e85d2f]/20 text-[#f49b7a]">
            {current.badge}
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="text-xs text-[#a69c92] hover:text-[#f5efe6] cursor-pointer"
          >
            Skip
          </button>
        </div>

        <div className="my-4 flex flex-col items-center text-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[#27221d] border border-[#362f29] flex items-center justify-center text-3xl">
            {current.emoji}
          </div>
          <h2 className="text-xl font-extrabold">{current.title}</h2>
          <p className="text-sm text-[#d6cdc3] leading-relaxed">
            {current.description}
          </p>
        </div>

        <div className="flex items-center justify-center gap-1.5 mb-4">
          {STEPS.map((s, idx) => (
            <span
              key={s.badge}
              className={`h-1.5 rounded-full transition-all ${
                idx === stepIndex ? 'w-6 bg-[#e85d2f]' : 'w-2 bg-[#362f29]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2.5 rounded-xl bg-[#27221d] hover:bg-[#332c26] border border-[#362f29] text-[#f5efe6] font-semibold text-sm cursor-pointer"
            >
              Back
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              if (isLast) {
                handleClose();
              } else {
                setStepIndex((i) => Math.min(STEPS.length - 1, i + 1));
              }
            }}
            className="flex-1 py-2.5 rounded-xl bg-[#e85d2f] hover:bg-[#d14d22] text-[#fffaf5] font-bold text-sm transition-colors cursor-pointer"
          >
            {isLast ? "Got it, Let's Play!" : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
};
