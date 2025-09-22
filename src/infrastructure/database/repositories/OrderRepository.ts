import { Repository, MoreThanOrEqual, LessThan } from "typeorm";
import { OrderEntity } from "../../../domain/entities/OrderEntity";
import { IOrderRepository } from "../../../domain/repositories/IOrderRepository";
import { BaseRepository } from "./BaseRepository";
import { OrderStatus } from "../../../domain/enum/OrderStatus";
import { getTypeORMRepository } from "../config/DataSource";

export class OrderRepository extends BaseRepository<OrderEntity> implements IOrderRepository {
    constructor(orderRepository: Repository<OrderEntity>) {
        super(orderRepository);
    }

    async findByClientId(clientId: string): Promise<OrderEntity[]> {
        return await this.repository.find({ where: { clientId } });
    }

    async findByProviderId(providerId: string): Promise<OrderEntity[]> {
        return await this.repository.find({ where: { providerId } });
    }

    async findPendingExpired(hours: number): Promise<OrderEntity[]> {
        const threshold = new Date(Date.now() - hours * 60 * 60 * 1000);
        return await this.repository.createQueryBuilder('order')
            .where('order.status = :status', { status: OrderStatus.PENDING })
            .andWhere('order.created_at <= :threshold', { threshold })
            .getMany();
    }

    async updateStatus(id: string, status: OrderStatus): Promise<void> {
        await this.repository.update(id, { status } as any);
    }

    async findByStatus(status: OrderStatus): Promise<OrderEntity[]> {
        return await this.repository.find({ where: { status } });
    }
}

export const orderRepository = new OrderRepository(
    getTypeORMRepository(OrderEntity)
)