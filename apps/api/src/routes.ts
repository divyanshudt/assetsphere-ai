import { Router, type Router as ExpressRouter } from 'express';

import { buildApiResponse } from '@assetsphere/shared';
import { Asset, AiInsight, Rental, Tenant } from '@assetsphere/types';
import authRoutes from './auth.routes.js';
import enforceTenant from './middleware/enforceTenant.js';

const router: ExpressRouter = Router();

const tenant: Tenant = {
  id: 'tenant-001',
  createdAt: new Date(),
  updatedAt: new Date(),
  name: 'Northwind Rentals',
  slug: 'northwind-rentals',
  plan: 'enterprise',
  status: 'active',
  industry: 'Construction',
};

const assets: Asset[] = [
  {
    id: 'asset-001',
    createdAt: new Date(),
    updatedAt: new Date(),
    tenantId: tenant.id,
    name: 'Volvo EC210 Excavator',
    sku: 'VOL-EC210',
    category: 'Heavy Equipment',
    status: 'available',
    location: 'Denver Yard A',
    dailyRate: 1450,
    replacementCost: 180000,
  },
  {
    id: 'asset-002',
    createdAt: new Date(),
    updatedAt: new Date(),
    tenantId: tenant.id,
    name: 'Genie GS-3232 Lift',
    sku: 'GEN-GS3232',
    category: 'Access Equipment',
    status: 'rented',
    location: 'Phoenix Yard B',
    dailyRate: 640,
    replacementCost: 42000,
  },
];

const rentals: Rental[] = [
  {
    id: 'rental-001',
    createdAt: new Date(),
    updatedAt: new Date(),
    tenantId: tenant.id,
    assetId: assets[1].id,
    customerName: 'Blue Peak Logistics',
    customerEmail: 'ops@bluepeak.com',
    startDate: new Date('2026-07-15'),
    endDate: new Date('2026-07-20'),
    totalAmount: 3840,
    status: 'active',
  },
];

const insights: AiInsight[] = [
  {
    id: 'insight-001',
    createdAt: new Date(),
    updatedAt: new Date(),
    tenantId: tenant.id,
    type: 'forecast',
    title: 'Demand spike expected in Q3',
    summary: 'Construction activity is trending upward, increasing utilization probability by 17%.',
    confidence: 0.91,
  },
];

router.get('/health', (_req, res) => {
  res.json(buildApiResponse('success', { status: 'healthy', service: 'core-api' }));
});

router.get('/tenants/me', enforceTenant(), (_req, res) => {
  res.json(buildApiResponse('success', tenant));
});

router.get('/assets', enforceTenant(), (_req, res) => {
  res.json(buildApiResponse('success', assets));
});

router.get('/rentals', enforceTenant(), (_req, res) => {
  res.json(buildApiResponse('success', rentals));
});

router.get('/insights', enforceTenant(), (_req, res) => {
  res.json(buildApiResponse('success', insights));
});

router.use('/auth', authRoutes);

export default router;
