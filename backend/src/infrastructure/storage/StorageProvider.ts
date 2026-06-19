export interface StorageProvider {
  save(tempPath: string, relativePath: string): Promise<void>;
  delete(relativePath: string): Promise<void>;
};