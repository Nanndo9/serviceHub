import { Column, Entity, PrimaryGeneratedColumn, OneToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { ClientEntity } from "./ClientEntity";
import { ProviderEntity } from "./ProviderEntity";

@Entity("users")
export class UserEntity {

    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ name: "email", unique: true })
    email: string

    @Column({ name: "hash_password" })
    hashPassword: string;

    @Column({ name: "active", default: true })
    active: boolean;

    @CreateDateColumn({ name: "created_at" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at" })
    updatedAt: Date;

    @OneToOne(() => ClientEntity, (client) => client.user)
    client: ClientEntity;

    @OneToOne(() => ProviderEntity, (provider) => provider.user)
    provider: ProviderEntity;
}
