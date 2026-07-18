export declare const APP_NAME = "AssetSphere AI";
export declare const API_VERSION = "v1";
export declare const DEFAULT_TENANT = "northwind-rentals";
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
export declare function formatCurrency(value: number, currency?: string): string;
export declare function buildApiResponse<T>(status: ApiStatus, data: T, service?: string, version?: string): ApiEnvelope<T>;
export declare function createTenantSlug(name: string): string;
//# sourceMappingURL=index.d.ts.map