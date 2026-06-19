import jwt from 'jsonwebtoken';
import crypto from 'crypto';

import { AppConfig } from '../AppConfig.js';


export interface AccessTokenPayload {
  id: string;
  role?: string;
};

export const signAccessToken = (payload: AccessTokenPayload): string => {
  return jwt.sign(payload, AppConfig.Auth.JWT_ACCESS_SECRET, { expiresIn: '15m' });
};

export const verifyAccessToken = (token: string): AccessTokenPayload => {
  return jwt.verify(token, AppConfig.Auth.JWT_ACCESS_SECRET) as AccessTokenPayload;
}

export const generateRefreshToken = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

export const getRefreshTokenHash = (token: string) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

export const buildTokens = (userId: string) => {
  const payload: AccessTokenPayload = { id: userId };
  const accessToken = signAccessToken(payload);
  const refreshToken = generateRefreshToken();
  const refreshTokenHash = getRefreshTokenHash(refreshToken);
  return { accessToken, refreshToken, refreshTokenHash };
};