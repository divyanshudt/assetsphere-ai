import { RequestHandler } from 'express';

export default function tenantMiddleware(): RequestHandler {
  return (req, _res, next) => {
    const header = (req.headers['x-tenant-id'] ?? req.headers['tenant-id']) as string | undefined;
    const query = (req.query && (req.query.tenantId as string | undefined)) ?? undefined;
    const body = (req as any).body && (req as any).body.tenantId;
    const tenantId = header ?? query ?? body;
    if (tenantId) {
      (req as any).tenantId = String(tenantId);
    }
    next();
  };
}
