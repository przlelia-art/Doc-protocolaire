import { Repository } from 'typeorm';
import { User } from './users.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    findAll(limit?: number, offset?: number): Promise<User[]>;
    findOneOrFail(id: number): Promise<User>;
    create(userData: Partial<User>): Promise<User>;
    update(id: number, updateData: Partial<User>): Promise<User>;
    remove(id: number): Promise<void>;
}
