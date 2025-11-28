import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from './verifyAccessToken';

export const requirePermission = (permission: string) => {
  return (req: Request, res: Response, next: NextFunction): any => {
    try {
      const raw = req.headers.authorization;
      if (!raw) return res.status(401).json({ message: 'Unauthorized' });

      const token = raw.split(' ')[1];
      const payload = verifyAccessToken(token);

      if (!payload.permissions.includes(permission)) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      (req as any).user = payload;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
  };
};