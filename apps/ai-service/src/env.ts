// Must be the FIRST import in index.ts so env vars are populated before
// any other module (e.g. @assetsphere/database, @assetsphere/auth) reads
// process.env at module-load time.
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load the repo-root .env (apps/api/src -> repo root is 3 levels up)
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const REQUIRED_IN_PRODUCTION = ['JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET', 'MONGODB_URI'];

if (process.env.NODE_ENV === 'production') {
  const missing = REQUIRED_IN_PRODUCTION.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    // Fail fast rather than silently falling back to insecure defaults.
    throw new Error(`Missing required environment variables in production: ${missing.join(', ')}`);
  }
}
