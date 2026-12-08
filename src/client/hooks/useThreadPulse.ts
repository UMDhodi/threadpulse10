import { useCallback, useEffect, useState } from 'react';
import type { GameStateResponse } from '../../shared/api';

type UseThreadPulseResult = {
  state: GameStateResponse | null;
  loading: boolean;
  submitting: boolean;
  error: string | null;
  submitGuess: (guess: string) => Promise<void>;
  resetGame: () => Promise<void>;
  refresh: () => Promise<void>;
};

const fetchGameState = async (): Promise<GameStateResponse> => {
  const res = await fetch('/api/game');
  if (!res.ok) {
    throw new Error(`Failed to load game (${res.status})`);
  }
  const data: GameStateResponse = await res.json();
  return data;
};

export const useThreadPulse = (): UseThreadPulseResult => {
  const [state, setState] = useState<GameStateResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchGameState()
      .then((data) => {
        if (active && data.type === 'game_state') {
          setState(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to connect to game server'
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchGameState();
      if (data.type === 'game_state') {
        setState(data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to connect to game server'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const submitGuess = useCallback(async (guess: string) => {
    const trimmed = guess.trim();
    if (!trimmed) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guess: trimmed }),
      });
      if (!res.ok) {
        throw new Error(`Failed to submit guess (${res.status})`);
      }
      const data: GameStateResponse = await res.json();
      if (data.type === 'game_state') {
        setState(data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not submit your guess'
      );
    } finally {
      setSubmitting(false);
    }
  }, []);

  const resetGame = useCallback(async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/reset', {
        method: 'POST',
      });
      if (!res.ok) {
        throw new Error(`Failed to reset game (${res.status})`);
      }
      const data: GameStateResponse = await res.json();
      if (data.type === 'game_state') {
        setState(data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not reset the game'
      );
    } finally {
      setSubmitting(false);
    }
  }, []);

  return {
    state,
    loading,
    submitting,
    error,
    submitGuess,
    resetGame,
    refresh,
  };
};
