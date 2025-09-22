import { ProviderEntity } from "../entities/ProviderEntity";
import { IBaseRepository } from "./IBaseRepository";

export interface IProviderRepository extends IBaseRepository<ProviderEntity> {
  findByUserId(userId: string): Promise<ProviderEntity | null>;
  findByName(name: string): Promise<ProviderEntity[]>;
}