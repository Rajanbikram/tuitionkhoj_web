import { AuthService } from './auth.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
