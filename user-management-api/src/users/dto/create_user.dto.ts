import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEmail, MaxLength, Length, IsOptional, IsDateString, } from 'class-validator';
import { IsDateInPast } from '../../validators/is-date-in-past.validator'

// DTO utilisé pour la création d'un utilisateur
export class CreateUserDto {
    // Prénom obligatoire
    @ApiProperty({ description: "User's first name", example: 'Marc' })
    @IsNotEmpty({ message: 'first_name is required' })
    @IsString({ message: 'first_name must be a string' })
    @MaxLength(100, { message: 'first_name cannot exceed 100 characters' })
    first_name: string;

    // Nom obligatoire
    @ApiProperty({ description: "User's last name", example: 'Leroux' })
    @IsNotEmpty({ message: 'name is required' })
    @IsString({ message: 'name must be a string' })
    @MaxLength(100, { message: 'name cannot exceed 100 characters' })
    name: string;

    // Email obligatoire et valide
    @ApiProperty({ description: "User's email", example: 'marc.leroux@example.com' })
    @IsNotEmpty({ message: 'mail is required' })
    @IsEmail({}, { message: 'mail must be a valid email address' })
    @MaxLength(150, { message: 'mail cannot exceed 150 characters' })
    mail: string;

    // Mot de passe obligatoire (entre 6 et 255 caractères)
    @ApiProperty({ description: "User's password", example: 'Test1234!' })
    @IsNotEmpty({ message: 'password is required' })
    @IsString({ message: 'password must be a string' })
    @Length(6, 255, { message: 'password must be between 6 and 255 characters' })
    password: string;

    // Date de naissance optionnelle, doit être une date valide et ne pas être dans le futur
    @ApiProperty({ description: "User's birth date (YYYY-MM-DD)", required: false, example: '1992-07-14' })
    @IsOptional()
    @IsDateString({}, { message: 'birth_date must be a valid ISO date string (YYYY-MM-DD)' })
    @IsDateInPast({ message: 'birth_date cannot be in the future' })
    birth_date?: string;
}
