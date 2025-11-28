import jwt from 'jsonwebtoken';
import { TokenPayload } from './types';

export const verifyAccessToken = (token: string): TokenPayload => {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as TokenPayload;
};