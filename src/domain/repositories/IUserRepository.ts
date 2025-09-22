import { UserEntity } from "../entities/UserEntity";
import { IBaseRepository } from "./IBaseRepository";

export interface IUserRepository extends IBaseRepository<UserEntity>{
    findByEmail(email: string): Promise<UserEntity | null>
    existsByEmail(email: string): Promise<boolean>
}