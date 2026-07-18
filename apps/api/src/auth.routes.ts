import { Router, type Router as ExpressRouter } from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

import { jwt } from '@assetsphere/auth';
import type { AuthUser } from '@assetsphere/auth';
import { connect as connectDb } from '@assetsphere/database';

const router: ExpressRouter = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function usersCollection() {
  const db = await connectDb();
  return db.collection('users');
}

router.post('/register', async (req, res) => {
  const { email, password, tenantId, role = 'Customer' } = req.body as Record<string, any>;
  if (!email || !password || !tenantId) {
    return res.status(400).json({ success: false, message: 'email, password and tenantId required' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ success: false, message: 'invalid email format' });
  }
  if (typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ success: false, message: 'password must be at least 8 characters' });
  }

  const usersCol = await usersCollection();
  const existing = await usersCol.findOne({ email });
  if (existing) return res.status(409).json({ success: false, message: 'email already registered' });

  const id = uuidv4();
  const passwordHash = await bcrypt.hash(password, 10);

  const created = {
    id,
    email,
    role,
    tenantId,
    isActive: true,
    passwordHash,
    createdAt: new Date(),
    updatedAt: new Date(),
  } as any;

  await usersCol.insertOne(created as any);

  const access = jwt.signAccessToken({ sub: id, tenantId, role });
  const refresh = jwt.signRefreshToken({ sub: id });

  return res.json({ success: true, data: { access, refresh, user: { id, email, role, tenantId } } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body as Record<string, any>;
  if (!email || !password) return res.status(400).json({ success: false, message: 'email and password required' });

  const usersCol = await usersCollection();
  const found = (await usersCol.findOne({ email })) as (AuthUser & { passwordHash: string }) | null;
  if (!found) return res.status(401).json({ success: false, message: 'invalid credentials' });

  const ok = await bcrypt.compare(password, found.passwordHash);
  if (!ok) return res.status(401).json({ success: false, message: 'invalid credentials' });

  const access = jwt.signAccessToken({ sub: found.id as string, tenantId: found.tenantId, role: found.role });
  const refresh = jwt.signRefreshToken({ sub: found.id as string });

  return res.json({ success: true, data: { access, refresh, user: { id: found.id, email: found.email, role: found.role, tenantId: found.tenantId } } });
});

router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body as Record<string, any>;
  if (!refreshToken) return res.status(400).json({ success: false, message: 'refreshToken required' });

  const payload = jwt.verifyRefreshToken(refreshToken);
  if (!payload) return res.status(401).json({ success: false, message: 'invalid refresh token' });

  const usersCol = await usersCollection();
  const user = (await usersCol.findOne({ id: payload.sub })) as (AuthUser & { passwordHash: string }) | null;
  if (!user) return res.status(404).json({ success: false, message: 'user not found' });

  const access = jwt.signAccessToken({ sub: user.id as string, tenantId: user.tenantId, role: user.role });
  return res.json({ success: true, data: { access } });
});

export default router;
