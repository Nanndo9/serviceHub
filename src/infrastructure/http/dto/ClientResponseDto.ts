export interface UserMinimalDto {
    id: string;
    email: string;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface ClientResponseDto {
    id: string;
    name: string;
    user: UserMinimalDto;
}

export default ClientResponseDto;
