import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import app from '../src/index.js';

const server = app.listen(5000);

describe('core API', () => {
  beforeAll(() => {
    return new Promise<void>((resolve) => {
      server.once('listening', () => resolve());
    });
  });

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
