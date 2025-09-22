import { ClientEntity } from '../../domain/entities/ClientEntity';
import { IClientRepository } from '../../domain/repositories/IClientRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { UserService, userService } from './UserService';
import { CreateUserDto } from '../dto/CreateUserDto';
import { cli } from 'winston/lib/winston/config';
import { clientRepository } from '../../infrastructure/database/repositories/ClientRepository';
import { userRepository } from '../../infrastructure/database/repositories/UserRepository';

export class ClientService {
    public constructor(
        private readonly clientRepository: IClientRepository,
        private readonly userRepository: IUserRepository,
        private readonly userService: UserService,
    ) { }

    async findByUserId(userId: string): Promise<ClientEntity | null> {
        return this.clientRepository.findByUserId(userId);
    }

    async createClientForUser(userId: string, name: string): Promise<ClientEntity> {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new Error('User not found');

        const existing = await this.clientRepository.findByUserId(userId);
        if (existing) throw new Error('Client already exists for this user');

        const client = new ClientEntity();
        client.name = name;
        client.user = user;

        const saved = await this.clientRepository.save(client as ClientEntity);
        return saved;
    }

    async createAndLinkUser(createUserDto: CreateUserDto, name: string): Promise<ClientEntity> {
        const user = await this.userService.createUser(createUserDto);
        const client = new ClientEntity();
        client.name = name;
        client.user = user;

        const saved = await this.clientRepository.save(client as ClientEntity);
        return saved;
    }
}
export const clientService = new ClientService(clientRepository,userRepository,userService);
