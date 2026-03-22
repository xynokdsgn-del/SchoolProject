import {
  createValidationError,
  validateEmailPayload
} from '../utils/validation.js';
import { sendEmailReport } from '../services/emailService.js';

export async function sendResultsEmail(req, res, next) {
  try {
    const payload = validateEmailPayload(req.body);

    if (!payload.valid) {
      throw createValidationError(payload.message);
    }

    await sendEmailReport(payload.data);

    res.json({
      message: 'Results sent successfully.'
    });
  } catch (error) {
    next(error);
  }
}
