import { OrderEntity } from "../entities/OrderEntity";
import { OrderStatus } from "../enum/OrderStatus";
import { IBaseRepository } from "./IBaseRepository";

export interface IOrderRepository extends IBaseRepository<OrderEntity> {
    findByClientId(clientId: string): Promise<OrderEntity[]>;
    findByProviderId(providerId: string): Promise<OrderEntity[]>;
    findPendingExpired(hours: number): Promise<OrderEntity[]>;
    updateStatus(id: string, status: OrderStatus): Promise<void>;
    findByStatus(status: OrderStatus): Promise<OrderEntity[]>;
}