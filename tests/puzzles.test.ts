import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluateGuess,
  getDailyCandidates,
  getDailyPuzzle,
  getMaskedSubredditHint,
  getPuzzleNumber,
  getUtcDateKey,
  normalizeGuess,
  PUZZLE_BANK,
} from '../src/shared/puzzles.ts';

test('getPuzzleNumber increments daily from epoch', () => {
  assert.equal(getPuzzleNumber('2026-11-11'), 1);
  assert.equal(getPuzzleNumber('2026-11-12'), 2);
  assert.equal(getPuzzleNumber('2026-12-08'), 28);
});

test('getDailyPuzzle returns deterministic valid puzzle', () => {
  const first = getDailyPuzzle('2026-12-08');
  const second = getDailyPuzzle('2026-12-08');
  assert.equal(first.id, second.id);
  assert.ok(PUZZLE_BANK.some((p) => p.id === first.id));
});

test('getUtcDateKey formats YYYY-MM-DD', () => {
  const date = new Date(Date.UTC(2026, 11, 8, 15, 0, 0));
  assert.equal(getUtcDateKey(date), '2026-12-08');
});

test('normalizeGuess strips r/ prefix and whitespace', () => {
  assert.equal(normalizeGuess(' r/MechanicalKeyboards '), 'mechanicalkeyboards');
  assert.equal(normalizeGuess('/r/Explain_Like_Im_Five'), 'explainlikeimfive');
});

test('evaluateGuess matches canonical name, alias, and category', () => {
  const target = PUZZLE_BANK[0]!;
  const exact = evaluateGuess('r/mechanicalkeyboards', target);
  assert.equal(exact.matched, true);
  assert.equal(exact.categoryMatch, true);

  const alias = evaluateGuess('mk', target);
  assert.equal(alias.matched, true);

  const sameCat = evaluateGuess('r/woodworking', target);
  assert.equal(sameCat.matched, false);
  assert.equal(sameCat.categoryMatch, true);
  assert.equal(sameCat.guessedCategory, 'Hobbies & Craft');

  const diffCat = evaluateGuess('r/ProgrammerHumor', target);
  assert.equal(diffCat.matched, false);
  assert.equal(diffCat.categoryMatch, false);
});

test('getMaskedSubredditHint reveals first char and uppercase initials', () => {
  const hint = getMaskedSubredditHint('MechanicalKeyboards');
  assert.ok(hint.startsWith('r/M '));
  assert.ok(hint.includes('K'));
  assert.ok(hint.includes('(19 chars)'));
});

test('getDailyCandidates returns 8 unique choices including target', () => {
  const dateKey = '2026-12-08';
  const target = getDailyPuzzle(dateKey);
  const candidates = getDailyCandidates(dateKey);
  assert.equal(candidates.length, 8);
  assert.equal(new Set(candidates).size, 8);
  assert.ok(candidates.includes(target.subreddit));
});
