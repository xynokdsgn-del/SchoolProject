import {
  createValidationError,
  validateGeneratePayload
} from '../utils/validation.js';
import { createQuestions } from '../services/openaiService.js';

export async function generateQuestions(req, res, next) {
  try {
    const payload = validateGeneratePayload(req.body);

    if (!payload.valid) {
      throw createValidationError(payload.message);
    }

    const questions = await createQuestions(payload.data);

    res.json({
      questions
    });
  } catch (error) {
    next(error);
  }
}
