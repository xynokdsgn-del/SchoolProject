import path from 'node:path';
import { fileURLToPath } from 'node:url';

import dotenv from 'dotenv';
import compression from 'compression';
import cors from 'cors';
import express from 'express';

import generationRoutes from './routes/generationRoutes.js';
import emailRoutes from './routes/emailRoutes.js';
import { apiRateLimiter } from './utils/rateLimiter.js';

const currentFile = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFile);

dotenv.config({
  path: path.resolve(currentDir, '../.env')
});

const app = express();
const port = Number(process.env.PORT) || 3001;

app.disable('x-powered-by');
app.use(compression());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
  })
);
app.use(express.json({ limit: '200kb' }));
app.use(apiRateLimiter);

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/generate', generationRoutes);
app.use('/send-email', emailRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found.'
  });
});

app.use((error, _req, res, _next) => {
  console.error(error);

  res.status(error.statusCode || 500).json({
    error: error.publicMessage || 'Something went wrong. Please try again.'
  });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
