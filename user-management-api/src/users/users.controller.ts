import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { CreateUserDto } from './create_user.dto';
import { UpdateUserDto } from './UpdateUsers.dto';
import { PaginationDto } from './PaginationUsers.dto'; // DTO pour limit & offset

// Controller pour gérer toutes les routes liées aux utilisateurs
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    // GET /users?limit=&offset=
    // Récupère tous les utilisateurs avec pagination
    @Get()
    findAll(@Query() query: PaginationDto): Promise<User[]> {
    const limit = query.limit ? Number(query.limit) : undefined;
    const offset = query.offset ? Number(query.offset) : undefined;
        return this.usersService.findAll(limit, offset);
    }

    // GET /users/:id
    // Récupère un utilisateur par ID
    @Get(':id')
    findOne(@Param('id') id: string): Promise<User> {
        return this.usersService.findOneOrFail(Number(id));
    }

    // POST /users
    // Crée un nouvel utilisateur et valide les champs via CreateUserDto
    @Post()
    create(@Body() userData: CreateUserDto): Promise<User> {
        return this.usersService.create(userData);
    }

    // PATCH /users/:id
    // Met à jour un utilisateur existant (partiellement)
    // Valide les champs via UpdateUserDto
    @Patch(':id')
    update(
    @Param('id') id: string,
    @Body() updateData: UpdateUserDto
    ): Promise<User> {
        return this.usersService.update(Number(id), updateData);
    }

    // DELETE /users/:id
    // Supprime un utilisateur par ID
    @Delete(':id')
    remove(@Param('id') id: string): Promise<void> {
        return this.usersService.remove(Number(id));
    }
}
