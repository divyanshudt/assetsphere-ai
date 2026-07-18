export interface BaseEntity {
    id: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface Tenant extends BaseEntity {
    name: string;
    slug: string;
    plan: 'starter' | 'growth' | 'enterprise';
    status: 'active' | 'trial' | 'suspended';
    industry: string;
}
export interface Asset extends BaseEntity {
    tenantId: string;
    name: string;
    sku: string;
    category: string;
    status: 'available' | 'rented' | 'maintenance' | 'retired';
    location: string;
    dailyRate: number;
    replacementCost: number;
    assignedOperatorId?: string;
}
export interface Rental extends BaseEntity {
    tenantId: string;
    assetId: string;
    customerName: string;
    customerEmail: string;
    startDate: Date;
    endDate: Date;
    totalAmount: number;
    status: 'draft' | 'active' | 'completed' | 'cancelled';
}
export interface AiInsight extends BaseEntity {
    tenantId: string;
    type: 'forecast' | 'recommendation' | 'maintenance' | 'pricing';
    title: string;
    summary: string;
    confidence: number;
}
//# sourceMappingURL=index.d.ts.map