import { ObjectLiteral, Repository } from "typeorm";
import { IBaseRepository } from "../../../domain/repositories/IBaseRepository";

export abstract class BaseRepository<T extends ObjectLiteral> implements IBaseRepository<T> {
    constructor(protected repository: Repository<T>) { }

    async findById(id: string): Promise<T | null> {
        return await this.repository.findOne({ where: { id } as any })
    }

    async save(entity: T): Promise<T> {
        return await this.repository.save(entity)
    }

    async update(id: string, updateData: Partial<T>): Promise<void> {
         await this.repository.update(id,updateData)
    }

    async delete(id: string): Promise<void> {
        await this.repository.delete(id)
    }

    async findAll(): Promise<T[]> {
        return await this.repository.find()
    }

}