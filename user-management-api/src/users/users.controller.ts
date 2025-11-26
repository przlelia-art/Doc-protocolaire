import { Controller, Get, Post, Patch, Delete, Param, Body, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { CreateUserDto } from './create_user.dto';
import { UpdateUserDto } from './UpdateUsers.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiQuery, ApiParam } from '@nestjs/swagger';

@ApiTags('users') // Groupe tous les endpoints users dans Swagger
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {} // Injection du service UsersService

// GET /users?limit=&offset=
// Récupère tous les utilisateurs avec pagination optionnelle
@Get()
@ApiOperation({ summary: 'Retrieve all users with optional pagination' })
@ApiQuery({ name: 'limit', required: false, description: 'Maximum number of users to return' })
@ApiQuery({ name: 'offset', required: false, description: 'Number of users to skip' })
@ApiResponse({ status: 200, description: 'List of users retrieved successfully', type: [User] })
async findAll(@Query('limit') limit?: string, @Query('offset') offset?: string): Promise<User[]> {
    const parsedLimit = limit ? Number(limit) : undefined;
    const parsedOffset = offset ? Number(offset) : undefined;
    return this.usersService.findAll(parsedLimit, parsedOffset);
    }

// GET /users/:id
// Récupère un utilisateur par ID
@Get(':id')
@ApiOperation({ summary: 'Retrieve a user by ID' })
@ApiParam({ name: 'id', description: 'ID of the user to retrieve' })
@ApiResponse({ status: 200, description: 'User retrieved successfully', type: User })
@ApiResponse({ status: 404, description: 'User not found' })
async findOne(@Param('id') id: string): Promise<User> {
    return this.usersService.findOneOrFail(Number(id));
    }

// POST /users
// Crée un nouvel utilisateur
@Post()
@ApiOperation({ summary: 'Create a new user' })
@ApiBody({ type: CreateUserDto })
@ApiResponse({ status: 201, description: 'User successfully created', type: User })
@ApiResponse({ status: 400, description: 'Bad request: invalid input data' })
@HttpCode(HttpStatus.CREATED)
async create(@Body() userData: CreateUserDto): Promise<User> {
    return this.usersService.create(userData);
    }

// PATCH /users/:id
// Met à jour partiellement un utilisateur existant
@Patch(':id')
@ApiOperation({ summary: 'Update a user partially' })
@ApiParam({ name: 'id', description: 'ID of the user to update' })
@ApiBody({ type: UpdateUserDto })
@ApiResponse({ status: 200, description: 'User successfully updated', type: User })
@ApiResponse({ status: 404, description: 'User not found' })
@ApiResponse({ status: 400, description: 'Bad request: invalid input data' })
async update(@Param('id') id: string, @Body() updateData: UpdateUserDto): Promise<User> {
    return this.usersService.update(Number(id), updateData);
    }

// DELETE /users/:id
// Supprime un utilisateur par ID
@Delete(':id')
@ApiOperation({ summary: 'Delete a user by ID' })
@ApiParam({ name: 'id', description: 'ID of the user to delete' })
@ApiResponse({ status: 200, description: 'User successfully deleted', schema: { example: { message: 'User with id 4 deleted successfully' } } })
@ApiResponse({ status: 404, description: 'User not found' })
@HttpCode(HttpStatus.OK)
async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.usersService.remove(Number(id));
    return { message: `User with id ${id} deleted successfully` };
    }
}
