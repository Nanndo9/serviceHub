import { Router, Request, Response, NextFunction } from 'express';
import { clientService, ClientService } from '../../../application/service/ClientService';
import { authClientService, AuthClientService } from '../../../application/service/AuthClientService';
import { HttpStatus } from '../../../domain/enum/httpStatus';

export class ClientRoute {
    constructor(private readonly clientService: ClientService, private readonly authClientService: AuthClientService) { }

    public getRoute(): Router {
        const router = Router();

        router.post('/signup', async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { email, password, name } = req.body;
                const client = await this.clientService.createAndLinkUser({ email, password } as any, name || '');
                res.status(HttpStatus.CREATED).json({
                    id: client.id,
                    name: client.name,
                    user: { id: client.user.id, email: client.user.email }
                });
            } catch (err) { next(err); }
        });

        router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { email, password } = req.body;
                const tokens = await this.authClientService.login(email, password);
                res.status(HttpStatus.OK).json(tokens);
            } catch (err) { next(err); }
        });

        return router;
    }
}

export const clientRoute = new ClientRoute(
    clientService,
    authClientService)
