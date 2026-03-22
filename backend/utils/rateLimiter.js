const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 20;

const requests = new Map();

export function apiRateLimiter(req, res, next) {
  const key = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  const now = Date.now();
  const record = requests.get(key) || { count: 0, expiresAt: now + WINDOW_MS };

  if (record.expiresAt < now) {
    record.count = 0;
    record.expiresAt = now + WINDOW_MS;
  }

  record.count += 1;
  requests.set(key, record);

  if (record.count > MAX_REQUESTS) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a minute and try again.'
    });
  }

  next();
}
