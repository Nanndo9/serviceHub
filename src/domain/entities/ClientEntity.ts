import { Column, Entity, OneToOne, JoinColumn, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "./UserEntity";

@Entity("client")
export class ClientEntity {

    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ name: "name", nullable: false })
    name: string

    @OneToOne(() => UserEntity, (user) => user.client)
    @JoinColumn()
    user: UserEntity
}