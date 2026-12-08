import './index.css';

import { showToast } from '@devvit/web/client';
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ClueStack } from './components/ClueStack';
import { GuessInput } from './components/GuessInput';
import { HomeView } from './components/HomeView';
import { ShareResultCard } from './components/ShareResultCard';
import { StatsModal } from './components/StatsModal';
import { ThreadPulseLogo } from './components/ThreadPulseLogo';
import { TutorialModal } from './components/TutorialModal';
import { useThreadPulse } from './hooks/useThreadPulse';

const TUTORIAL_STORAGE_KEY = 'threadpulse_tutorial_seen_v1';

const hasSeenTutorial = (): boolean => {
  try {
    return window.localStorage.getItem(TUTORIAL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

const markTutorialSeen = (): void => {
  try {
    window.localStorage.setItem(TUTORIAL_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors inside restricted iframes
  }
};

export const App = () => {
  const { state, loading, submitting, error, submitGuess, resetGame, refresh } =
    useThreadPulse();
  const [view, setView] = useState<'play' | 'home'>('play');
  const [statsOpen, setStatsOpen] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState<boolean>(
    () => !hasSeenTutorial()
  );

  const handleCloseTutorial = () => {
    markTutorialSeen();
    setTutorialOpen(false);
  };

  const handleReset = async () => {
    await resetGame();
    showToast('Board reset! Fresh round started.');
  };

  const handleReplayFromHome = async () => {
    await resetGame();
    setView('play');
    showToast('New round ready!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#141210] text-[#f5efe6] flex flex-col items-center justify-center gap-3 p-6">
        <ThreadPulseLogo size="md" />
        <p className="text-sm text-[#a69c92]">
          Loading today&apos;s ThreadPulse...
        </p>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="min-h-screen bg-[#141210] text-[#f5efe6] flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-base font-bold text-[#f49b7a]">
          Could not load today&apos;s puzzle
        </p>
        <p className="text-xs text-[#a69c92] max-w-xs">
          {error ?? 'Please try refreshing.'}
        </p>
        <button
          type="button"
          onClick={() => void refresh()}
          className="px-4 py-2 rounded-xl bg-[#e85d2f] text-[#fffaf5] text-sm font-bold cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  const isFinished = state.status !== 'playing';

  return (
    <div className="min-h-screen bg-[#141210] text-[#f5efe6] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#141210]/90 backdrop-blur-md border-b border-[#362f29]">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ThreadPulseLogo
              size="sm"
              onClick={() => setView('home')}
              title="ThreadPulse Home"
            />
            <button
              type="button"
              onClick={() =>
                setView((prev) => (prev === 'home' ? 'play' : 'home'))
              }
              className={`h-8 px-2.5 rounded-lg border text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                view === 'home'
                  ? 'bg-[#e85d2f] border-[#e85d2f] text-[#fffaf5]'
                  : 'bg-[#1e1a17] hover:bg-[#27221d] border-[#362f29] text-[#f5efe6]'
              }`}
              title={view === 'home' ? 'Back to puzzle' : 'Home page'}
              aria-label="Home page"
            >
              <span>🏠</span>
              <span className="hidden sm:inline">Home</span>
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight leading-none text-[#f5efe6]">
                ThreadPulse{' '}
                <span className="text-[#a69c92] font-semibold">
                  #{state.puzzleNumber}
                </span>
              </h1>
              <p className="text-[11px] text-[#a69c92] mt-0.5">
                u/{state.username}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {view === 'play' && state.guesses.length > 0 ? (
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleReset()}
                className="h-8 px-2.5 rounded-full bg-[#1e1a17] hover:bg-[#27221d] border border-[#362f29] text-xs font-bold text-[#f5efe6] disabled:opacity-50 flex items-center gap-1 cursor-pointer"
                title="Reset current board"
              >
                <span>↺</span>
                <span className="hidden sm:inline">Reset</span>
              </button>
            ) : null}
            <span
              className="px-2.5 py-1 rounded-full bg-[#1e1a17] border border-[#362f29] text-xs font-bold text-[#ecc06b]"
              title="Current daily streak"
            >
              🔥 {state.stats.currentStreak}
            </span>
            <button
              type="button"
              onClick={() => setTutorialOpen(true)}
              className="w-8 h-8 rounded-full bg-[#1e1a17] hover:bg-[#27221d] border border-[#362f29] text-xs font-bold text-[#d6cdc3] flex items-center justify-center cursor-pointer"
              aria-label="Tutorial"
              title="Tutorial & How to Play"
            >
              ?
            </button>
            <button
              type="button"
              onClick={() => setStatsOpen(true)}
              className="px-2.5 h-8 rounded-full bg-[#1e1a17] hover:bg-[#27221d] border border-[#362f29] text-xs font-bold text-[#f5efe6] flex items-center gap-1 cursor-pointer"
              aria-label="Stats and community pulse"
            >
              <span>📊</span>
              <span className="hidden sm:inline">Pulse</span>
            </button>
          </div>
        </div>
      </header>

      {view === 'home' ? (
        <HomeView
          state={state}
          submitting={submitting}
          onPlay={() => setView('play')}
          onReplay={handleReplayFromHome}
          onOpenTutorial={() => setTutorialOpen(true)}
          onOpenStats={() => setStatsOpen(true)}
        />
      ) : (
        <main className="flex-1 max-w-xl w-full mx-auto px-4 py-4 flex flex-col gap-4 pb-8">
          {!isFinished && state.guesses.length === 0 ? (
            <div className="rounded-xl bg-[#e85d2f]/10 border border-[#e85d2f]/30 px-3.5 py-2.5 text-xs text-[#f5d8cc]">
              <strong className="text-[#fffaf5]">Goal:</strong> Read the clues
              below and tap one of the 8 suspected subreddits (or type your
              own) in{' '}
              <strong className="text-[#fffaf5]">
                {state.maxGuesses} tries
              </strong>
              .
            </div>
          ) : null}

          {error ? (
            <div className="rounded-xl bg-[#2e1b18] border border-[#c4441d]/50 px-3.5 py-2.5 text-xs text-[#f4b39f]">
              {error}
            </div>
          ) : null}

          {isFinished && state.solution ? (
            <ShareResultCard
              puzzleNumber={state.puzzleNumber}
              status={state.status}
              guesses={state.guesses}
              maxGuesses={state.maxGuesses}
              streak={state.stats.currentStreak}
              solution={state.solution}
              submitting={submitting}
              onReplay={handleReset}
              onOpenStats={() => setStatsOpen(true)}
            />
          ) : null}

          <GuessInput
            candidates={state.candidates}
            guesses={state.guesses}
            maxGuesses={state.maxGuesses}
            disabled={isFinished}
            submitting={submitting}
            onSubmit={submitGuess}
          />

          <div className="flex items-center justify-between pt-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#a69c92]">
              Clue Dossier (
              {Math.min(5, isFinished ? 5 : state.guesses.length + 2)}
              /5 Unlocked)
            </h2>
            <span className="text-[11px] text-[#80776e]">
              {state.community.totalPlayersToday} playing today
            </span>
          </div>

          <ClueStack
            clues={state.clues}
            guessCount={state.guesses.length}
            isFinished={isFinished}
          />
        </main>
      )}

      <TutorialModal open={tutorialOpen} onClose={handleCloseTutorial} />

      <StatsModal
        open={statsOpen}
        onClose={() => setStatsOpen(false)}
        stats={state.stats}
        community={state.community}
        puzzleNumber={state.puzzleNumber}
      />
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
