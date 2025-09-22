import { Repository } from "typeorm";
import { ClientEntity } from "../../../domain/entities/ClientEntity";
import { IClientRepository } from "../../../domain/repositories/IClientRepository";
import { BaseRepository } from "./BaseRepository";
import { getTypeORMRepository } from "../config/DataSource";

export class ClientRepository extends BaseRepository<ClientEntity> implements IClientRepository {
    constructor(clientRepository: Repository<ClientEntity>) {
        super(clientRepository);
    }

    async findByUserId(id: string): Promise<ClientEntity | null> {
        return await this.repository.findOne({ where: { user: { id } } as any });
    }
}

export const clientRepository = new ClientRepository(
    getTypeORMRepository(ClientEntity)
)