"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_TENANT = exports.API_VERSION = exports.APP_NAME = void 0;
exports.formatCurrency = formatCurrency;
exports.buildApiResponse = buildApiResponse;
exports.createTenantSlug = createTenantSlug;
exports.APP_NAME = 'AssetSphere AI';
exports.API_VERSION = 'v1';
exports.DEFAULT_TENANT = 'northwind-rentals';
function formatCurrency(value, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}
function buildApiResponse(status, data, service = exports.APP_NAME, version = exports.API_VERSION) {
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
function createTenantSlug(name) {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}
//# sourceMappingURL=index.js.map