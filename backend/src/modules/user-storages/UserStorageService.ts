import { ConflictError, NotFoundError } from "../../common/exceptions/HttpErrors.js";
import { getSafeFileName } from "../../common/utils/string.utils.js";
import type { ICradle } from "../../container.js";
import type { CreateStorageDto, QueryFilter, UpdateStorageDto } from "./user-storage.types.js";
import type { StorageRecordsQueryParams } from "./user-storage.types.js";


export class UserStorageService {
  private userStorageRepository: ICradle['userStorageRepository'];

  public constructor({ userStorageRepository }: ICradle) {
    this.userStorageRepository = userStorageRepository;
  }

  public async getAll(userId: string) {
    return await this.userStorageRepository.getAll(userId);
  }

  public async getById(storageId: string, userId: string) {
    const storage = await this.userStorageRepository.getById(storageId, userId);
    if (!storage) {
      throw new NotFoundError('NOT_FOUND');
    }
    return {
      id: storage.id,
      name: storage.name,
      description: storage.description,
      maxRecords: storage.maxRecords,
      createdAt: storage.createdAt
    };
  }

  public async create(userId: string, storage: CreateStorageDto) {
    const createdStorage = await this.userStorageRepository.create({
      name: storage.name,
      description: storage.description,
      maxRecords: storage.maxRecords,
      userId: userId
    });
    return createdStorage;
  }

  public async update(id: string, userId: string, storage: UpdateStorageDto) {
    const updatedStorage = await this.userStorageRepository.update({
      id: id,
      name: storage.name,
      description: storage.description,
      maxRecords: storage.maxRecords,
      userId: userId
    });
    return updatedStorage;
  }

  public async delete(id: string, userId: string) {
    const storageInUse = await this.userStorageRepository.checkStorageInUse(id);
    if (storageInUse) {
      throw new ConflictError('STORAGE_IN_USE');
    }
    await this.userStorageRepository.delete(id, userId);
  }

  public async clearStorage(storageId: string, userId: string) {
    const storage = await this.userStorageRepository.getById(storageId, userId);
    if (!storage) {
      throw new NotFoundError('NOT_FOUND');
    }
    await this.userStorageRepository.clearStorage(storageId);
  }

  public async addRecord(storageId: string, userId: string, data: unknown) {
    await this.userStorageRepository.withTransaction(async (tx) => {
      const storage = await this.userStorageRepository.getById(storageId, userId, tx);
      if (!storage) {
        throw new Error();
      }

      await this.userStorageRepository.createRecord(storageId, data, tx);

      if (storage.maxRecords) {
        await this.userStorageRepository.deleteOldestRecords(storageId, storage.maxRecords, tx);
      }
    });
  }

  public async deleteRecord(storageId: string, recordId: string) {
    await this.userStorageRepository.deleteRecord(storageId, recordId);
  }

  public async getRecords(storageId: string, userId: string, params: StorageRecordsQueryParams) {
    return await this.userStorageRepository.getRecords(storageId, userId, params);
  }

  public async getExportData(storageId: string, userId: string, queryFilter: QueryFilter) {
    const storage = await this.userStorageRepository.getById(storageId, userId);
    if (!storage) {
      throw new NotFoundError('NOT_FOUND');
    }
    const fileName = getSafeFileName(storage.name, 'json');
    const storageData = await this.getStorageData(storageId, userId, queryFilter);
    return {
      fileName,
      storageData
    };
  }

  public async getStorageData(storageId: string, userId: string, queryFilter: QueryFilter) {
    const storage = await this.userStorageRepository.getById(storageId, userId);
    if (!storage) {
      throw new NotFoundError('NOT_FOUND');
    }
    const queryParams: StorageRecordsQueryParams = {
      mode: queryFilter.mode,
      dateFrom: queryFilter.dateFrom,
      dateTo: queryFilter.dateTo,
      limit: queryFilter.limit,
      page: queryFilter.page,
      sortOrder: queryFilter.sortOrder
    };
    const { records, total } = await this.userStorageRepository.getRecords(storageId, userId, queryParams);

    const finalRecords = records.map(r => ({
      id: r.id,
      data: r.data,
      createdAt: r.createdAt
    }));

    return {
      records: finalRecords,
      total
    };
  }
};