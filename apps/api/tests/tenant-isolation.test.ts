import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

vi.mock('@assetsphere/database', () => {
  return {
    connect: async () => ({ collection: () => ({ findOne: async () => null, insertOne: async () => ({}) }) }),
    disconnect: async () => {},
    default: { connect: async () => ({}), disconnect: async () => {} },
  };
});

import app from '../src/index.js';
import { jwt } from '@assetsphere/auth';

let server: ReturnType<typeof app.listen>;
const PORT = 5100;

describe('tenant isolation', () => {
  beforeAll(async () => {
    server = app.listen(PORT);
    await new Promise<void>((resolve, reject) => {
      server.once('listening', () => resolve());
      server.once('error', reject);
    });
  }, 20000);

  it('rejects requests without access token (401)', async () => {
    const res = await fetch(`http://127.0.0.1:${PORT}/api/assets`);
    expect(res.status).toBe(401);
  });

  it('rejects requests with token but tenant mismatch (403)', async () => {
    const token = jwt.signAccessToken({ sub: 'user-x', tenantId: 'tenant-A', role: 'Customer' });
    const res = await fetch(`http://127.0.0.1:${PORT}/api/assets`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'x-tenant-id': 'tenant-B',
      },
    });
    expect(res.status).toBe(403);
  });

  it('allows requests when token tenant matches header (200)', async () => {
    const tenantId = 'tenant-A';
    const token = jwt.signAccessToken({ sub: 'user-x', tenantId, role: 'Customer' });
    const res = await fetch(`http://127.0.0.1:${PORT}/api/assets`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'x-tenant-id': tenantId,
      },
    });
    expect(res.status).toBe(200);
    const payload = await res.json();
    expect(payload.success).toBe(true);
    expect(Array.isArray(payload.data)).toBe(true);
  });

  afterAll(() => {
    server.close();
  });
});
