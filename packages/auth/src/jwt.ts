import jwt from 'jsonwebtoken';

function resolveSecret(envVar: string, devFallback: string): string {
  const value = process.env[envVar];
  if (value) return value;

  if (process.env.NODE_ENV === 'production') {
    throw new Error(`${envVar} must be set in production (refusing to use an insecure default).`);
  }

  console.warn(`[auth] ${envVar} not set — using an insecure development-only fallback.`);
  return devFallback;
}

const ACCESS_SECRET = resolveSecret('JWT_ACCESS_SECRET', 'dev_access_secret_change_me');
const REFRESH_SECRET = resolveSecret('JWT_REFRESH_SECRET', 'dev_refresh_secret_change_me');

export interface AccessTokenPayload {
  sub: string;
  tenantId: string;
  role: string;
}

export function signAccessToken(payload: AccessTokenPayload, expiresIn = '15m') {
  return (jwt as any).sign(payload, ACCESS_SECRET as any, { algorithm: 'HS256', expiresIn });
}

export function verifyAccessToken(token: string) {
  try {
    return (jwt as any).verify(token, ACCESS_SECRET as any) as AccessTokenPayload;
  } catch (err) {
    return null;
  }
}

export function signRefreshToken(payload: { sub: string }, expiresIn = '7d') {
  return (jwt as any).sign(payload, REFRESH_SECRET as any, { algorithm: 'HS256', expiresIn });
}

export function verifyRefreshToken(token: string) {
  try {
    return (jwt as any).verify(token, REFRESH_SECRET as any) as { sub: string };
  } catch (err) {
    return null;
  }
}

export default { signAccessToken, verifyAccessToken, signRefreshToken, verifyRefreshToken };
