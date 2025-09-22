import { Repository } from "typeorm";
import { UserEntity } from "../../../domain/entities/UserEntity";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { BaseRepository } from "./BaseRepository";
import { getTypeORMRepository } from "../config/DataSource";

export class UserRepository extends BaseRepository<UserEntity> implements IUserRepository {
    constructor(userRepository: Repository<UserEntity>) {
        super(userRepository)
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        return await this.repository.findOne({ where: { email } })
    }

    async existsByEmail(email: string): Promise<boolean> {
        const count = await this.repository.count({ where: { email } })
        return count > 0;
    }
}

export const userRepository = new UserRepository(
    getTypeORMRepository(UserEntity)
)