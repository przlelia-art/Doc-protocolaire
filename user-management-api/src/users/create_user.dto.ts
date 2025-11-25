import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEmail, MaxLength, Length, IsOptional, IsDateString } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ description: 'Prénom de l’utilisateur', maxLength: 100 })
    @IsNotEmpty({ message: 'Le prénom est obligatoire' })
    @IsString({ message: 'Le prénom doit être une chaîne de caractères' })
    @MaxLength(100, { message: 'Le prénom ne peut pas dépasser 100 caractères' })
    first_name: string;

    @ApiProperty({ description: 'Nom de l’utilisateur', maxLength: 100 })
    @IsNotEmpty({ message: 'Le nom est obligatoire' })
    @IsString({ message: 'Le nom doit être une chaîne de caractères' })
    @MaxLength(100, { message: 'Le nom ne peut pas dépasser 100 caractères' })
    name: string;

    @ApiProperty({ description: 'Email de l’utilisateur', maxLength: 150 })
    @IsNotEmpty({ message: 'L’email est obligatoire' })
    @IsEmail({}, { message: 'L’email doit être valide' })
    @MaxLength(150, { message: 'L’email ne peut pas dépasser 150 caractères' })
    mail: string;

    @ApiProperty({ description: 'Mot de passe de l’utilisateur', minLength: 6, maxLength: 255 })
    @IsNotEmpty({ message: 'Le mot de passe est obligatoire' })
    @IsString({ message: 'Le mot de passe doit être une chaîne de caractères' })
    @Length(6, 255, { message: 'Le mot de passe doit contenir entre 6 et 255 caractères' })
    password: string;

    @ApiPropertyOptional({ description: 'Date de naissance de l’utilisateur (optionnelle)', type: String, format: 'date' })
    @IsOptional()
    @IsDateString({}, { message: 'La date de naissance doit être une date valide' })
    birth_date?: string;
}
