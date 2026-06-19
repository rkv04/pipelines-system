import crypto from 'node:crypto';
import fs from 'node:fs/promises';

import { AppConfig } from '../AppConfig.js';


export const encrypt = (data: string): Buffer => {
  const key = Buffer.from(AppConfig.Credentials.AES_SECRET_KEY, 'hex');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

  const encryptedData = Buffer.concat([
    cipher.update(data, 'utf-8'),
    cipher.final()
  ]);
  const authTag = cipher.getAuthTag();

  return Buffer.concat([iv, authTag, encryptedData]);
};

export const decrypt = (data: Buffer): string => {
  const key = Buffer.from(AppConfig.Credentials.AES_SECRET_KEY, 'hex');
  const iv = data.subarray(0, 12);
  const authTag = data.subarray(12, 28);
  const encryptedData = data.subarray(28);

  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);

  const decryptedData = Buffer.concat([
    decipher.update(encryptedData),
    decipher.final()
  ]).toString('utf-8');

  return decryptedData;
};

export const getFileHash = async (path: string): Promise<string> => {
  const buffer = await fs.readFile(path);
  return crypto.createHash('sha256').update(buffer).digest('hex');
}