import path from 'node:path';
import { v4 as uuidv4 } from 'uuid'

import { getFileHash } from "../../common/utils/crypto.utils.js";
import type { ICradle } from "../../container.js";
import type { CreateScriptInfoDto, UpdateScriptDto } from "./script.types.js";
import { ConflictError, NotFoundError } from '../../common/exceptions/HttpErrors.js';


export class UserScriptService {
  private userScriptRepository: ICradle['userScriptRepository'];
  private storageProvider: ICradle['storageProvider'];

  public constructor({ userScriptRepository, storageProvider }: ICradle) {
    this.userScriptRepository = userScriptRepository;
    this.storageProvider = storageProvider;
  }

  public async getAll(userId: string) {
    return await this.userScriptRepository.getAll(userId);
  }

  public async getById(id: string, userId: string) {
    const script = await this.userScriptRepository.getById(id, userId);
    if (!script) {
      throw new NotFoundError();
    }
    return {
      id: script.id,
      name: script.name,
      runtimeId: script.runtimeId,
      displayFileName: script.displayFileName,
      createdAt: script.createdAt
    };
  }

  public async getFile(id: string, userId: string) {
    const script = await this.userScriptRepository.getById(id, userId);
    if (!script) {
      throw new NotFoundError();
    }
    const relativePath = this.getScriptStoragePath(userId, script.fileName);
    const fullPath = this.storageProvider.getFullFilePath(relativePath);
    return {
      displayFileName: script.displayFileName,
      path: fullPath
    };
  }

  public async getExecInfo(id: string, userId: string) {
    const script = await this.userScriptRepository.getById(id, userId);
    if (!script) {
      return;
    }
    const relativePath = this.getScriptStoragePath(userId, script.fileName);
    const fullPath = this.storageProvider.getFullFilePath(relativePath);
    return {
      path: fullPath,
      runtimeId: script.runtimeId
    };
  }

  public async create(scriptInfo: CreateScriptInfoDto, file: Express.Multer.File, userId: string) {
    const savedFile = await this.saveFile(userId, file);
    try {
      const createdScript = await this.userScriptRepository.create({
        name: scriptInfo.name,
        userId: userId,
        displayFileName: file.originalname,
        fileName: savedFile.fileName,
        fileHash: savedFile.fileHash,
        runtimeId: scriptInfo.runtimeId
      });
      return createdScript;
    }
    catch (err) {
      await this.deleteFile(userId, savedFile.fileName);
      throw err;
    }
  }

  public async update(
    id: string,
    userId: string,
    scriptInfo: UpdateScriptDto,
    file?: Express.Multer.File
  ) {
    const oldScript = await this.userScriptRepository.getById(id, userId);
    if (!oldScript) {
      throw new NotFoundError();
    }

    let savedFile: { fileName: string; fileHash: string } | null = null;
    try {
      const updateData = {
        ...oldScript,
        name: scriptInfo.name,
        runtimeId: scriptInfo.runtimeId
      };

      if (file) {
        savedFile = await this.saveFile(userId, file);
        updateData.fileName = savedFile.fileName;
        updateData.fileHash = savedFile.fileHash;
        updateData.displayFileName = file.originalname;
      }

      const updatedScript = await this.userScriptRepository.update(updateData);
      if (file) {
        await this.deleteFile(userId, oldScript.fileName);
      }
      return updatedScript;
    }
    catch (err) {
      if (savedFile) {
        await this.deleteFile(userId, savedFile.fileName);
      }
      throw err;
    }
  }

  public async delete(scriptId: string, userId: string) {
    const scriptInUse = await this.userScriptRepository.checkScriptInUse(scriptId);
    if (scriptInUse) {
      throw new ConflictError('SCRIPT_IN_USE');
    }
    const deletedScript = await this.userScriptRepository.delete(scriptId, userId);
    if (!deletedScript) {
      throw new NotFoundError();
    }
    await this.deleteFile(userId, deletedScript.fileName);
  }

  private getScriptStoragePath(userId: string, fileName: string): string {
    return path.join('scripts', userId, fileName);
  }

  private async saveFile(userId: string, file: Express.Multer.File) {
    const fileExt = path.extname(file.originalname);
    const fileName = `${uuidv4()}${fileExt}`;
    const fileHash = await getFileHash(file.path);
    const relativePath = this.getScriptStoragePath(userId, fileName);
    await this.storageProvider.save(file.path, relativePath);
    return { fileName, fileHash };
  }

  private async deleteFile(userId: string, fileName: string) {
    const relativePath = this.getScriptStoragePath(userId, fileName);
    await this.storageProvider.delete(relativePath);
  }
};