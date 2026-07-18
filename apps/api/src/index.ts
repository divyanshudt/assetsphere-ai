import './env.js'; // MUST be first: populates process.env before anything else loads

import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

import routes from './routes.js';
import { connect as connectDb, disconnect as disconnectDb } from '@assetsphere/database';
import tenantMiddleware from './middleware/tenant.js';

const app: Express = express();
const port = Number(process.env.PORT || 5000);

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : false,
    credentials: true,
  }),
);
app.use(express.json({ limit: '1mb' }));

// General rate limit for all API traffic
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

// Stricter limit on auth endpoints to slow down credential stuffing / brute force
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts, please try again later.' },
});
app.use('/api/auth', authLimiter);

app.use(tenantMiddleware());
app.use('/api', routes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Centralized error handler — must have 4 args for Express to recognize it
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err);
  const message =
    process.env.NODE_ENV === 'production' ? 'Internal server error' : String((err as Error)?.message ?? err);
  res.status(500).json({ success: false, message });
});

let server: ReturnType<Express['listen']> | undefined;

async function start() {
  try {
    await connectDb();
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn('Failed to connect to MongoDB:', err);
    if (process.env.NODE_ENV === 'production') {
      // In production, don't serve traffic against a broken DB connection.
      process.exit(1);
    }
  }

  if (process.env.NODE_ENV !== 'test') {
    server = app.listen(port, () => {
      console.log(`Core API Service running on port ${port}`);
    });
  }
}

async function shutdown(signal: string) {
  console.log(`${signal} received. Shutting down gracefully...`);
  if (server) {
    await new Promise<void>((resolve) => server!.close(() => resolve()));
  }
  await disconnectDb();
  process.exit(0);
}

if (process.env.NODE_ENV !== 'test') {
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
  void start();
}

export default app;
