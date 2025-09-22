import { ClientEntity } from "../entities/ClientEntity";
import { IBaseRepository } from "./IBaseRepository";

export interface IClientRepository extends IBaseRepository<ClientEntity> {
    findByUserId(id: string): Promise<ClientEntity | null>
}