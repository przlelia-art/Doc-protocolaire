import { Controller, Get, Post, Patch, Delete, Param, Body, Query, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create_user.dto';
import { UpdateUserDto } from './dto/UpdateUsers.dto';
import { UserResponseDto } from './dto/users-response.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger';

@ApiTags('users') // Regroupe tous les endpoints de ce controller sous l'onglet "users" dans Swagger
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

// GET /users?limit=&offset=
// Récupère tous les utilisateurs avec pagination optionnelle
@Get()
@ApiOperation({ summary: "Récupérer tous les utilisateurs avec pagination" })
@ApiQuery({ name: 'limit', required: false, description: "Nombre maximum de résultats à retourner" })
@ApiQuery({ name: 'offset', required: false, description: "Décalage pour la pagination" })
@ApiResponse({ status: 200, description: "Liste des utilisateurs", type: [UserResponseDto] })
findAll(@Query('limit') limit?: string, @Query('offset') offset?: string): Promise<UserResponseDto[]> {
    const parsedLimit = limit ? Number(limit) : undefined;
    const parsedOffset = offset ? Number(offset) : undefined;
    return this.usersService.findAll(parsedLimit, parsedOffset);
    }

// GET /users/:id
// Récupère un utilisateur par son ID
@Get(':id')
@ApiOperation({ summary: "Récupérer un utilisateur par son ID" })
@ApiParam({ name: 'id', description: "ID de l'utilisateur à récupérer" })
@ApiResponse({ status: 200, description: "Utilisateur trouvé", type: UserResponseDto })
@ApiResponse({ status: 404, description: "Utilisateur non trouvé" })
async findOne(@Param('id') id: string): Promise<UserResponseDto> {
    return this.usersService.findOneOrFail(Number(id));
    }

// POST /users
// Crée un nouvel utilisateur
@Post()
@ApiOperation({ summary: "Créer un nouvel utilisateur" })
@ApiBody({ type: CreateUserDto })
@ApiResponse({ status: 201, description: "Utilisateur créé avec succès", type: UserResponseDto })
@ApiResponse({ status: 400, description: "Données invalides" })
create(@Body() userData: CreateUserDto): Promise<UserResponseDto> {
    return this.usersService.create(userData);
    }

// PATCH /users/:id
// Met à jour partiellement un utilisateur existant
@Patch(':id')
@ApiOperation({ summary: "Mettre à jour un utilisateur existant" })
@ApiParam({ name: 'id', description: "ID de l'utilisateur à mettre à jour" })
@ApiBody({ type: UpdateUserDto })
@ApiResponse({ status: 200, description: "Utilisateur mis à jour avec succès", type: UserResponseDto })
@ApiResponse({ status: 400, description: "Données invalides" })
@ApiResponse({ status: 404, description: "Utilisateur non trouvé" })
update(@Param('id') id: string, @Body() updateData: UpdateUserDto): Promise<UserResponseDto> {
    return this.usersService.update(Number(id), updateData);
    }

// DELETE /users/:id
// Supprime un utilisateur par son ID
@Delete(':id')
@ApiOperation({ summary: "Supprimer un utilisateur par son ID" })
@ApiParam({ name: 'id', description: "ID de l'utilisateur à supprimer" })
@ApiResponse({ status: 200, description: "Utilisateur supprimé avec succès" })
@ApiResponse({ status: 404, description: "Utilisateur non trouvé" })
remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.usersService.remove(Number(id)).then(() => ({
        message: "User with id ${id} deleted successfully",
    }));
    }
}
