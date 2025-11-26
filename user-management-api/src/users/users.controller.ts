import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create_user.dto';
import { UpdateUserDto } from './UpdateUsers.dto';
import { UserResponseDto } from './users-reponse.dto';
import { plainToInstance } from 'class-transformer';

// UsersController gère toutes les routes HTTP liées aux utilisateurs
// Toutes les routes commencent par /users grâce au décorateur @Controller('users')
@Controller('users')
export class UsersController {
    // Injection du service UsersService pour gérer la logique métier
    constructor(private readonly usersService: UsersService) {}

    // GET /users?limit=&offset=
    // Récupère tous les utilisateurs avec option de pagination
    // @param limit - nombre maximum de résultats
    // @param offset - décalage pour la pagination
@Get()
async findAll(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string
): Promise<UserResponseDto[]> {
    const parsedLimit = limit ? Number(limit) : undefined;
    const parsedOffset = offset ? Number(offset) : undefined;

    // On récupère les utilisateurs depuis le service
    const users = await this.usersService.findAll(parsedLimit, parsedOffset);

    // On transforme les entités User en UserResponseDto pour ne jamais renvoyer le mot de passe
    return users.map(user => plainToInstance(UserResponseDto, user));
    }

// GET /users/:id
// Récupère un utilisateur par son ID
// @param id - ID de l'utilisateur
@Get(':id')
async findOne(@Param('id') id: string): Promise<UserResponseDto> {
    const user = await this.usersService.findOneOrFail(Number(id));
    return plainToInstance(UserResponseDto, user);
    }

// POST /users
// Crée un nouvel utilisateur
// Utilise CreateUserDto pour valider les champs name et email
// @param userData - données de création de l'utilisateur
@Post()
async create(@Body() userData: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.usersService.create(userData);
    return plainToInstance(UserResponseDto, user);
    }

// PATCH /users/:id
// Met à jour partiellement un utilisateur
// @param id - ID de l'utilisateur à modifier
// @param updateData - données à mettre à jour (optionnelles)
@Patch(':id')
async update(
    @Param('id') id: string,
    @Body() updateData: UpdateUserDto
): Promise<UserResponseDto> {
    const user = await this.usersService.update(Number(id), updateData);
    return plainToInstance(UserResponseDto, user);
    }

// DELETE /users/:id
// Supprime un utilisateur par son ID
// @param id - ID de l'utilisateur à supprimer
@Delete(':id')
async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.usersService.remove(Number(id));
    // On renvoie un message clair pour confirmer la suppression
    return { message: `User with id ${id} deleted successfully` };
    }
}

