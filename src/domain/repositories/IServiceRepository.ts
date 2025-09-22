import { ServiceEntity } from "../entities/ServiceEntity";
import { ServiceStatus } from "../enum/ServiceStatus";
import { IBaseRepository } from "./IBaseRepository";

export interface IServiceRepository extends IBaseRepository<ServiceEntity> {
  findByProviderId(providerId: string): Promise<ServiceEntity[]>;
  findActiveServices(): Promise<ServiceEntity[]>;
  softDelete(id: string): Promise<void>;
  findByStatus(status: ServiceStatus): Promise<ServiceEntity[]>;
}