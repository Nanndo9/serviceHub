import { IUserRepository } from '../../domain/repositories/IUserRepository';
import * as bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserEntity } from '../../domain/entities/UserEntity';
import { userRepository } from '../../infrastructure/database/repositories/UserRepository';

export interface Tokens {
  accessToken: string;
  refreshToken?: string;
}

export class AuthService {
  constructor(private readonly userRepository: IUserRepository) {}

  async authenticate(email: string, password: string): Promise<UserEntity> {
    const user = await this.userRepository.findByEmail(email.toLowerCase().trim());
    if (!user) throw new Error('Invalid credentials');

    const match = await bcrypt.compare(password, user.hashPassword);
    if (!match) throw new Error('Invalid credentials');

    if (!user.active) throw new Error('User is inactive');

    return user;
  }

  generateAccessToken(user: UserEntity, audience = 'client', expiresIn = '15m'): string {
    const payload = { sub: user.id, email: user.email, aud: audience };
  const secret = process.env.JWT_SECRET || 'dev-secret';
  return jwt.sign(payload as any, secret as any, { expiresIn } as any);
  }

  generateRefreshToken(user: UserEntity, audience = 'client', expiresIn = '7d'): string {
    const payload = { sub: user.id, aud: audience };
  const secret = process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret';
  return jwt.sign(payload as any, secret as any, { expiresIn } as any);
  }

  generateTokens(user: UserEntity, audience = 'client'): Tokens {
    return {
      accessToken: this.generateAccessToken(user, audience),
      refreshToken: this.generateRefreshToken(user, audience),
    };
  }
}

export const authService = new AuthService(userRepository)