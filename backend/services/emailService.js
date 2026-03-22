import nodemailer from 'nodemailer';

import { formatResultsEmailHtml, formatResultsEmailText } from '../utils/emailTemplates.js';

export async function sendEmailReport(payload) {
  const { EMAIL_USER, EMAIL_PASS, EMAIL_FROM } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    const error = new Error('Missing email configuration.');
    error.statusCode = 500;
    error.publicMessage =
      'Email is not configured on the server yet. Add EMAIL_USER and EMAIL_PASS and try again.';
    throw error;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: EMAIL_FROM || EMAIL_USER,
    to: payload.email,
    subject: `Test results for ${payload.studentName}`,
    text: formatResultsEmailText(payload),
    html: formatResultsEmailHtml(payload)
  });
}
