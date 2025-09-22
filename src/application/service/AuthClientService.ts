import { authService, AuthService, Tokens } from './AuthService';
import { clientService, ClientService } from './ClientService';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { userRepository } from '../../infrastructure/database/repositories/UserRepository';

export class AuthClientService {
    constructor(
        private readonly authService: AuthService,
        private readonly clientService: ClientService,
        private readonly userRepository: IUserRepository,
    ) { }

    async login(email: string, password: string): Promise<Tokens> {
        const user = await this.authService.authenticate(email, password);
        const client = await this.clientService.findByUserId(user.id);
        if (!client) throw new Error('User is not a client');

        const tokens = this.authService.generateTokens(user, 'client');
        return tokens;
    }
}

export const authClientService = new AuthClientService(authService,clientService,userRepository);
