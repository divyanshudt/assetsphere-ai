import { RequestHandler } from 'express';
import { jwt } from '@assetsphere/auth';

export default function enforceTenant(): RequestHandler {
  return (req, res, next) => {
    const authHeader = req.headers.authorization as string | undefined;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    const payload = token ? jwt.verifyAccessToken(token) : null;
    if (!payload) {
      res.status(401).json({ success: false, message: 'invalid or missing access token' });
      return;
    }

    const reqTenant = (req as any).tenantId as string | undefined;
    if (!reqTenant) {
      res.status(400).json({ success: false, message: 'tenant id required' });
      return;
    }

    if (payload.tenantId !== reqTenant) {
      res.status(403).json({ success: false, message: 'tenant mismatch' });
      return;
    }

    (req as any).user = { id: payload.sub, tenantId: payload.tenantId, role: payload.role };
    next();
  };
}
