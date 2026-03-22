import OpenAI from 'openai';

import {
  buildGenerationPrompt,
  ensureQuestionsShape
} from '../utils/questionUtils.js';

const MODEL = process.env.OPENAI_MODEL || 'gpt-5';
const REQUEST_TIMEOUT_MS = 18000;
const MAX_ATTEMPTS = 3;

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
  : null;

export async function createQuestions({ grade, questionCount, topic }) {
  if (!client) {
    const error = new Error('Missing OpenAI configuration.');
    error.statusCode = 500;
    error.publicMessage =
      'The server is missing OpenAI configuration. Add OPENAI_API_KEY and try again.';
    throw error;
  }

  let lastError;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await withTimeout(
        client.responses.create({
          model: MODEL,
          input: buildGenerationPrompt({ grade, questionCount, topic })
        }),
        REQUEST_TIMEOUT_MS
      );

      const rawText = (response.output_text || '').trim();
      const parsed = JSON.parse(rawText);

      return ensureQuestionsShape(parsed, questionCount);
    } catch (error) {
      lastError = error;
    }
  }

  const error = new Error('Question generation failed.');
  error.statusCode = 502;
  error.publicMessage =
    'We could not generate a valid test right now. Please try again in a moment.';
  error.cause = lastError;
  throw error;
}

function withTimeout(promise, timeoutMs) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      const timeoutError = new Error(`Request timed out after ${timeoutMs}ms.`);
      timeoutError.code = 'REQUEST_TIMEOUT';

      setTimeout(() => reject(timeoutError), timeoutMs);
    })
  ]);
}
