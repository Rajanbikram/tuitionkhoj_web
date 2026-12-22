import { UsersService } from '../users/users.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
export declare class AuthService {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(createUserDto: CreateUserDto): Promise<{
        name: string;
        email: string;
        username: string;
        phoneNumber: string;
        profilePicture: string;
        role: string;
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }>;
}
