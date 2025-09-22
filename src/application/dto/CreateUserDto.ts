import { IsEmail, IsString, MinLength, Matches } from 'class-validator';

export class CreateUserDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    @Matches(/(?=.*[A-Za-z])(?=.*\d)/, { message: 'Password must contain letters and numbers' })
    password: string;
}