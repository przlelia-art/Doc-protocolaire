import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) {}

  // Récupère tous les utilisateurs, avec option de pagination
    findAll(limit?: number, offset?: number): Promise<User[]> {
        return this.usersRepository.find({
            skip: offset,
            take: limit,
            order: { name: 'ASC' },
        });
    }

  // Récupère un utilisateur par id, lance une exception si non trouvé
    async findOneOrFail(id: number): Promise<User> {
        const user = await this.usersRepository.findOneBy({ id });
            if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
            }
            return user;
    }

  // Crée un nouvel utilisateur
    async create(userData: Partial<User>): Promise<User> {
        const user = this.usersRepository.create(userData); // Prépare l'entité
        return this.usersRepository.save(user); // Sauvegarde en base
    }

  // Met à jour un utilisateur existant
    async update(id: number, updateData: Partial<User>): Promise<User> {
        const user = await this.findOneOrFail(id); // Vérifie si l'utilisateur existe
        Object.assign(user, updateData); // Merge les nouvelles données
        return this.usersRepository.save(user); // Sauvegarde les modifications
    }

  // Supprime un utilisateur par id
    async remove(id: number): Promise<void> {
        const result = await this.usersRepository.delete(id);
            if (result.affected === 0) {
            throw new NotFoundException(`User with id ${id} not found`);
            }
    }
}
