import { Controller, Get, Post, Patch, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { CreateUserDto } from './create_user.dto';
import { UpdateUserDto } from './UpdateUsers.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('users') // Regroupe toutes les routes de ce contrôleur dans Swagger sous le label "users"
@Controller('users') // Préfixe toutes les routes avec /users
export class UsersController {
    constructor(private readonly usersService: UsersService) {} // Injection du service qui contient la logique métier

    // Récupérer tous les utilisateurs
    @Get()
    @ApiOperation({ summary: 'Récupère tous les utilisateurs avec pagination optionnelle' })
    @ApiQuery({ name: 'limit', required: false, description: 'Nombre maximum de résultats', type: Number })
    @ApiQuery({ name: 'offset', required: false, description: 'Décalage pour la pagination', type: Number })
    @ApiResponse({ status: 200, description: 'Liste des utilisateurs', type: [User] })
    findAll(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string
    ): Promise<User[]> {
    // Convertit les paramètres de requête en nombres si ils existent
    const parsedLimit = limit ? Number(limit) : undefined;
    const parsedOffset = offset ? Number(offset) : undefined;
    // Appelle le service pour récupérer les utilisateurs
        return this.usersService.findAll(parsedLimit, parsedOffset);
    }

  // Récupérer un utilisateur par ID
    @Get(':id')
    @ApiOperation({ summary: 'Récupère un utilisateur spécifique par son ID' })
    @ApiParam({ name: 'id', description: 'ID de l’utilisateur', type: Number })
    @ApiResponse({ status: 200, description: 'Utilisateur trouvé', type: User })
    @ApiResponse({ status: 404, description: 'Utilisateur non trouvé' })
    async findOne(@Param('id', ParseIntPipe) id: number): Promise<User> {
    // Appelle le service pour récupérer un utilisateur par ID
        return this.usersService.findOneOrFail(id);
    }

    // Créer un nouvel utilisateur
    @Post()
    @ApiOperation({ summary: 'Crée un nouvel utilisateur' })
    @ApiBody({ type: CreateUserDto })
    @ApiResponse({ status: 201, description: 'Utilisateur créé avec succès', type: User })
    create(@Body() userData: CreateUserDto): Promise<User> {
    // Passe les données au service qui va créer l’utilisateur en base
        return this.usersService.create(userData);
    }

    // Mettre à jour un utilisateur
    @Patch(':id')
    @ApiOperation({ summary: 'Met à jour un utilisateur existant (modifications partielles possibles)' })
    @ApiParam({ name: 'id', description: 'ID de l’utilisateur à modifier', type: Number })
    @ApiBody({ type: UpdateUserDto })
    @ApiResponse({ status: 200, description: 'Utilisateur mis à jour', type: User })
    @ApiResponse({ status: 404, description: 'Utilisateur non trouvé' })
    update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: UpdateUserDto
    ): Promise<User> {
    // Appelle le service pour mettre à jour l’utilisateur existant
        return this.usersService.update(id, updateData);
    }

    // Supprimer un utilisateur
    @Delete(':id')
    @ApiOperation({ summary: 'Supprime un utilisateur par son ID' })
    @ApiParam({ name: 'id', description: 'ID de l’utilisateur à supprimer', type: Number })
    @ApiResponse({ status: 204, description: 'Utilisateur supprimé avec succès' })
    @ApiResponse({ status: 404, description: 'Utilisateur non trouvé' })
    async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    // Appelle le service pour supprimer l’utilisateur
        return this.usersService.remove(id);
    }
}
