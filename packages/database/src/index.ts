export const DB_VERSION = '1.0.0';

export interface DatabaseIndexDefinition {
  name: string;
  fields: string[];
  unique?: boolean;
}

export function buildCollectionIndexes(collectionName: string): DatabaseIndexDefinition[] {
  const indexes: Record<string, DatabaseIndexDefinition[]> = {
    tenants: [
      { name: 'tenant_slug_idx', fields: ['slug'], unique: true },
      { name: 'tenant_status_idx', fields: ['status'] },
    ],
    assets: [
      { name: 'asset_tenant_idx', fields: ['tenantId'] },
      { name: 'asset_status_idx', fields: ['status'] },
      { name: 'asset_sku_idx', fields: ['sku'], unique: true },
    ],
    rentals: [
      { name: 'rental_tenant_idx', fields: ['tenantId'] },
      { name: 'rental_status_idx', fields: ['status'] },
      { name: 'rental_dates_idx', fields: ['startDate', 'endDate'] },
    ],
  };

  return indexes[collectionName] ?? [];
}

export { default as mongo } from './mongo.js';
export { connect, disconnect } from './mongo.js';

