import { useMemo, useState, type FormEvent } from 'react';
import type { GuessResult } from '../../shared/api';
import { normalizeGuess, SUBREDDIT_CATALOG } from '../../shared/puzzles';

type GuessInputProps = {
  candidates: string[];
  guesses: GuessResult[];
  maxGuesses: number;
  disabled: boolean;
  submitting: boolean;
  onSubmit: (guess: string) => Promise<void>;
};

export const GuessInput = ({
  candidates,
  guesses,
  maxGuesses,
  disabled,
  submitting,
  onSubmit,
}: GuessInputProps) => {
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const alreadyGuessedSet = useMemo(
    () => new Set(guesses.map((g) => normalizeGuess(g.guess))),
    [guesses]
  );

  const suggestions = useMemo(() => {
    const clean = normalizeGuess(query);
    if (!clean) {
      return SUBREDDIT_CATALOG.filter(
        (item) => !alreadyGuessedSet.has(normalizeGuess(item.subreddit))
      ).slice(0, 6);
    }
    return SUBREDDIT_CATALOG.filter((item) => {
      const normSub = normalizeGuess(item.subreddit);
      if (alreadyGuessedSet.has(normSub)) return false;
      if (normSub.includes(clean)) return true;
      return (
        item.aliases?.some((alias) => normalizeGuess(alias).includes(clean)) ??
        false
      );
    }).slice(0, 6);
  }, [query, alreadyGuessedSet]);

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || disabled || submitting) return;
    if (alreadyGuessedSet.has(normalizeGuess(trimmed))) return;
    setDropdownOpen(false);
    setQuery('');
    await onSubmit(trimmed);
  };

  const handleSelectSuggestion = async (subreddit: string) => {
    if (disabled || submitting) return;
    setDropdownOpen(false);
    setQuery('');
    await onSubmit(subreddit);
  };

  const isDuplicate =
    query.trim().length > 0 &&
    alreadyGuessedSet.has(normalizeGuess(query.trim()));

  return (
    <div className="flex flex-col gap-3">
      {!disabled ? (
        <form onSubmit={handleFormSubmit} className="relative">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a69c92] font-bold text-sm select-none">
                r/
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                onFocus={() => setDropdownOpen(true)}
                onBlur={() => {
                  setTimeout(() => setDropdownOpen(false), 150);
                }}
                placeholder={`Guess subreddit (${guesses.length + 1}/${maxGuesses})...`}
                className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-[#1e1a17] border border-[#362f29] focus:border-[#e85d2f] focus:outline-none text-sm text-[#f5efe6] placeholder:text-[#7c7369]"
                disabled={submitting}
                autoComplete="off"
                aria-label="Subreddit guess"
              />
            </div>
            <button
              type="submit"
              disabled={!query.trim() || submitting || isDuplicate}
              className="px-4 py-2.5 rounded-xl bg-[#e85d2f] hover:bg-[#d14d22] disabled:bg-[#27221d] disabled:text-[#7c7369] text-[#fffaf5] font-bold text-sm transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
            >
              {submitting ? '...' : 'Guess'}
            </button>
          </div>

          {isDuplicate ? (
            <p className="mt-1 text-xs text-[#ecc06b]">
              You already guessed that community.
            </p>
          ) : null}

          {dropdownOpen && suggestions.length > 0 ? (
            <ul className="absolute z-20 left-0 right-0 mt-1.5 rounded-xl bg-[#1e1a17] border border-[#362f29] shadow-2xl overflow-hidden divide-y divide-[#2b2520]">
              {suggestions.map((item) => (
                <li key={item.subreddit}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      void handleSelectSuggestion(item.subreddit);
                    }}
                    className="w-full px-3.5 py-2 text-left flex items-center justify-between hover:bg-[#27221d] transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#f5efe6]">
                      r/{item.subreddit}
                    </span>
                    <span className="text-[11px] text-[#a69c92]">
                      {item.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {candidates.length > 0 ? (
            <div className="mt-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#a69c92] mb-1.5">
                Quick-Pick Today&apos;s Suspects (or type any r/ above)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {candidates.map((sub) => {
                  const norm = normalizeGuess(sub);
                  const prior = guesses.find(
                    (g) => normalizeGuess(g.guess) === norm
                  );
                  return (
                    <button
                      key={sub}
                      type="button"
                      disabled={Boolean(prior) || submitting}
                      onClick={() => void handleSelectSuggestion(sub)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        prior
                          ? prior.matched
                            ? 'bg-[#1a3326] border-[#3b9b6d]/60 text-[#8ce0b3] cursor-default'
                            : prior.categoryMatch
                              ? 'bg-[#332714] border-[#dda13b]/50 text-[#ecc06b] cursor-default'
                              : 'bg-[#1a1613] border-[#2d2722] text-[#736a61] line-through cursor-default'
                          : 'bg-[#1e1a17] hover:bg-[#27221d] hover:border-[#e85d2f]/70 border-[#362f29] text-[#f5efe6] cursor-pointer active:scale-[0.97]'
                      }`}
                    >
                      r/{sub}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </form>
      ) : null}

      {guesses.length > 0 ? (
        <div className="flex flex-col gap-1.5">
          {guesses.map((g, idx) => (
            <div
              key={`${g.guess}-${idx}`}
              className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs sm:text-sm ${
                g.matched
                  ? 'bg-[#1a3326]/80 border-[#3b9b6d]/50 text-[#a9ebd0]'
                  : g.categoryMatch
                    ? 'bg-[#332714]/70 border-[#dda13b]/45 text-[#f2d08a]'
                    : 'bg-[#1e1a17] border-[#362f29] text-[#c7bdb2]'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                <span aria-hidden="true">
                  {g.matched ? '🟩' : g.categoryMatch ? '🟨' : '⬛'}
                </span>
                <span>{g.guess}</span>
              </div>
              <span className="text-[11px] opacity-85">
                {g.matched
                  ? 'Exact Match!'
                  : g.categoryMatch
                    ? `Same Category (${g.guessedCategory})`
                    : g.guessedCategory
                      ? g.guessedCategory
                      : 'Different Vibe'}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
