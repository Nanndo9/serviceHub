import { Repository } from "typeorm";
import { ServiceEntity } from "../../../domain/entities/ServiceEntity";
import { IServiceRepository } from "../../../domain/repositories/IServiceRepository";
import { BaseRepository } from "./BaseRepository";
import { ServiceStatus } from "../../../domain/enum/ServiceStatus";
import { getTypeORMRepository } from "../config/DataSource";

export class ServiceRepository extends BaseRepository<ServiceEntity> implements IServiceRepository {
    constructor(serviceRepository: Repository<ServiceEntity>) {
        super(serviceRepository);
    }

    async findByProviderId(providerId: string): Promise<ServiceEntity[]> {
        return await this.repository.find({ where: { providerId } });
    }

    async findActiveServices(): Promise<ServiceEntity[]> {
        return await this.repository.find({ where: { status: ServiceStatus.ACTIVE } as any });
    }

    async softDelete(id: string): Promise<void> {
        await this.repository.update(id, { status: ServiceStatus.INACTIVE } as any);
    }

    async findByStatus(status: ServiceStatus): Promise<ServiceEntity[]> {
        return await this.repository.find({ where: { status } });
    }
}

export const serviceRepository = new ServiceRepository(
    getTypeORMRepository(ServiceEntity)
)