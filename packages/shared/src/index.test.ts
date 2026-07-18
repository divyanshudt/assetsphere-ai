import { describe, expect, it } from 'vitest';

import { APP_NAME, buildApiResponse, formatCurrency } from './index';

describe('shared platform utilities', () => {
  it('formats currency consistently for enterprise reporting', () => {
    expect(formatCurrency(1250000)).toBe('$1,250,000.00');
    expect(formatCurrency(42.5)).toBe('$42.50');
  });

  it('builds a consistent API envelope for platform responses', () => {
    const response = buildApiResponse('success', { tenant: 'Northwind Rentals' });

    expect(response.success).toBe(true);
    expect(response.data.tenant).toBe('Northwind Rentals');
    expect(response.meta.service).toBe(APP_NAME);
  });
});
