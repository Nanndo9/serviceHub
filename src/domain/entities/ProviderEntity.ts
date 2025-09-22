import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "./UserEntity";


@Entity("provider")
export class ProviderEntity {

    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ name: "name" })
    name: string

    @Column({ name: "professional_description" })
    professionalDescription: string


    @OneToOne(() => UserEntity, (user) => user.provider, { onDelete: 'CASCADE' })
    @JoinColumn()
    user: UserEntity;
}