import fs from 'node:fs/promises';
import path from 'node:path';

import type { StorageProvider } from "./StorageProvider.js";
import { AppConfig } from '../../common/AppConfig.js';


export class LocalStorageProvider implements StorageProvider {
  private readonly root = AppConfig.Uploads.UPLOAD_DIR;

  public async save(tempPath: string, relativePath: string): Promise<void> {
    const fullPath = path.join(this.root, relativePath);
    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.rename(tempPath, fullPath);
  }

  public async delete(relativePath: string): Promise<void> {
    try {
      const fullPath = path.join(this.root, relativePath);
      await fs.unlink(fullPath);
    }
    catch (err: any) {
      if (err.code === 'ENOENT') {
        return;
      }
      throw err;
    }
  }

  public getFullFilePath(relativePath: string) {
    return path.join(this.root, relativePath);
  }
};