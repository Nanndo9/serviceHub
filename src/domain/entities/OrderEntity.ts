import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn } from "typeorm";
import { ClientEntity } from "./ClientEntity";
import { ServiceEntity } from "./ServiceEntity";
import { ProviderEntity } from "./ProviderEntity";
import { OrderStatus } from "../enum/OrderStatus";

@Entity("orders")
export class OrderEntity {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ name: "client_id" })
    clientId: string;

    @Column({ name: "service_id" })
    serviceId: string;

    @Column({ name: "provider_id" })
    providerId: string;

    @Column({ name: "charged_amount", type: "decimal", precision: 10, scale: 2 })
    chargedAmount: number;

    @Column({ name: "status", type: "enum", enum: OrderStatus })
    status: OrderStatus;

    @CreateDateColumn({ name: "created_at" })
    createdAt: Date;

    @Column({ name: "completed_at", nullable: true })
    completedAt?: Date;

    @ManyToOne(() => ClientEntity)
    @JoinColumn({ name: "client_id" })
    client: ClientEntity;

    @ManyToOne(() => ServiceEntity)
    @JoinColumn({ name: "service_id" })
    service: ServiceEntity;

    @ManyToOne(() => ProviderEntity)
    @JoinColumn({ name: "provider_id" })
    provider: ProviderEntity;
}