import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create_user.dto';
import { UpdateUserDto } from './dto/UpdateUsers.dto';
import { UserResponseDto } from './dto/users-response.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(limit?: string, offset?: string): Promise<UserResponseDto[]>;
    findOne(id: string): Promise<UserResponseDto>;
    create(userData: CreateUserDto): Promise<UserResponseDto>;
    update(id: string, updateData: UpdateUserDto): Promise<UserResponseDto>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
