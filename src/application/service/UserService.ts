import { UserEntity } from "../../domain/entities/UserEntity";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { userRepository } from "../../infrastructure/database/repositories/UserRepository";
import { CreateUserDto } from "../dto/CreateUserDto";
import * as bcrypt from "bcrypt";

 export class UserService {
    constructor(private readonly userRepository: IUserRepository) { }

    async createUser(createUserDto: CreateUserDto): Promise<UserEntity> {
        const email = this.normalizeEmail(createUserDto.email);

        if (!this.isValidEmail(email)) {
            throw new Error("Invalid email format");
        }

        const exists = await this.userRepository.existsByEmail(email);
        if (exists) {
            throw new Error("Email is already in use");
        }

        if (!this.isValidPassword(createUserDto.password)) {
            throw new Error("Password must have at least 8 characters, including letters and numbers");
        }

        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

        const user = new UserEntity();
        user.email = email;
        user.hashPassword = hashedPassword;
        user.active = true;

        const saved = await this.userRepository.save(user as UserEntity);
        return saved;
    }

    private normalizeEmail(email: string): string {
        return email.trim().toLowerCase();
    }

    private isValidEmail(email: string): boolean {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    private isValidPassword(password: string): boolean {
        const hasMinLength = password.length >= 8;
        const hasLetter = /[a-zA-Z]/.test(password);
        const hasNumber = /\d/.test(password);

        return hasMinLength && hasLetter && hasNumber;
    }
}
export const userService = new UserService(userRepository)