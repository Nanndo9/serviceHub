import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { ProviderEntity } from "./ProviderEntity";
import { ServiceStatus } from "../enum/ServiceStatus";


@Entity("services")
export class ServiceEntity {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ name: "title" })
    title: string;

    @Column({ name: "description" })
    description: string;

    @Column({ name: "price", type: "decimal", precision: 10, scale: 2 })
    price: number;

    @Column({ name: "status", type: "enum", enum: ServiceStatus })
    status: ServiceStatus;

    @ManyToOne(() => ProviderEntity)
    @JoinColumn({ name: "provider_id" })
    provider: ProviderEntity;

    @Column({ name: "provider_id" })
    providerId: string;
}