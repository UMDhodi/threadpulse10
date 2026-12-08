import { Hono } from 'hono';
import { context, reddit } from '@devvit/web/server';
import type { ErrorResponse } from '../../shared/api';
import { getGameState, resetDailyGame, submitGuess } from '../core/gameStore';

export const api = new Hono();

const resolveUserIdentity = async (): Promise<{
  userId: string;
  username: string;
}> => {
  const username = (await reddit.getCurrentUsername()) ?? 'anonymous';
  const userId = context.userId ?? username;
  return { userId, username };
};

api.get('/game', async (c) => {
  const { postId } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'postId is required but missing from context' },
      400
    );
  }

  try {
    const { userId, username } = await resolveUserIdentity();
    const state = await getGameState({ postId, userId, username });
    return c.json(state);
  } catch (error) {
    console.error(`Error loading game state for post ${postId}:`, error);
    return c.json<ErrorResponse>(
      {
        status: 'error',
        message:
          error instanceof Error ? error.message : 'Failed to load game state',
      },
      500
    );
  }
});

api.post('/guess', async (c) => {
  const { postId } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'postId is required' },
      400
    );
  }

  try {
    const body: unknown = await c.req.json();
    const rawGuess =
      typeof body === 'object' &&
      body !== null &&
      'guess' in body &&
      typeof body.guess === 'string'
        ? body.guess
        : '';

    if (!rawGuess.trim()) {
      return c.json<ErrorResponse>(
        { status: 'error', message: 'Guess cannot be empty' },
        400
      );
    }

    const { userId, username } = await resolveUserIdentity();
    const state = await submitGuess({
      postId,
      userId,
      username,
      rawGuess,
    });
    return c.json(state);
  } catch (error) {
    console.error(`Error submitting guess for post ${postId}:`, error);
    return c.json<ErrorResponse>(
      {
        status: 'error',
        message:
          error instanceof Error ? error.message : 'Failed to submit guess',
      },
      500
    );
  }
});

api.post('/reset', async (c) => {
  const { postId } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'postId is required' },
      400
    );
  }

  try {
    const { userId, username } = await resolveUserIdentity();
    const state = await resetDailyGame({ postId, userId, username });
    return c.json(state);
  } catch (error) {
    console.error(`Error resetting game for post ${postId}:`, error);
    return c.json<ErrorResponse>(
      {
        status: 'error',
        message:
          error instanceof Error ? error.message : 'Failed to reset game',
      },
      500
    );
  }
});
