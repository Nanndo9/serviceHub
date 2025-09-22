import { Repository } from "typeorm";
import { ProviderEntity } from "../../../domain/entities/ProviderEntity";
import { IProviderRepository } from "../../../domain/repositories/IProviderRepository";
import { BaseRepository } from "./BaseRepository";
import { getTypeORMRepository } from "../config/DataSource";

export class ProviderRepository extends BaseRepository<ProviderEntity> implements IProviderRepository {
    constructor(providerRepository: Repository<ProviderEntity>) {
        super(providerRepository);
    }

    async findByUserId(userId: string): Promise<ProviderEntity | null> {
        return await this.repository.findOne({ where: { user: { id: userId } } as any });
    }

    async findByName(name: string): Promise<ProviderEntity[]> {
        return await this.repository.find({ where: { name } });
    }
}

export const providerRepository = new ProviderRepository(
    getTypeORMRepository(ProviderEntity)
)