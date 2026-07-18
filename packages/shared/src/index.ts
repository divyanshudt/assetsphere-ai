export const APP_NAME = 'AssetSphere AI';
export const API_VERSION = 'v1';
export const DEFAULT_TENANT = 'northwind-rentals';

export type ApiStatus = 'success' | 'error';

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  meta: {
    service: string;
    version: string;
    generatedAt: string;
  };
}

export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function buildApiResponse<T>(status: ApiStatus, data: T, service = APP_NAME, version = API_VERSION): ApiEnvelope<T> {
  return {
    success: status === 'success',
    data,
    meta: {
      service,
      version,
      generatedAt: new Date().toISOString(),
    },
  };
}

export function createTenantSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
