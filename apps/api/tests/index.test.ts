import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

vi.mock('@assetsphere/database', () => {
  return {
    connect: async () => ({ collection: () => ({}) }),
    disconnect: async () => {},
    default: { connect: async () => ({}), disconnect: async () => {} },
  };
});

import app from '../src/index.js';

let server: ReturnType<typeof app.listen>;

describe('core API', () => {
  beforeAll(async () => {
    server = app.listen(5000);
    await new Promise<void>((resolve, reject) => {
      server.once('listening', () => resolve());
      server.once('error', reject);
    });
  }, 20000);

  it('returns health status for platform monitoring', async () => {
    const response = await fetch('http://127.0.0.1:5000/api/health');

    expect(response.status).toBe(200);
    const payload = await response.json();
    expect(payload.success).toBe(true);
    expect(payload.data.status).toBe('healthy');
  });

  afterAll(() => {
    server.close();
  });
});
