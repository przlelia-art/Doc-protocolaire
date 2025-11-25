import { IsNotEmpty, IsString, IsEmail, MaxLength, Length, IsOptional, IsDateString } from 'class-validator';

export class CreateUserDto {
    // Prénom
    @IsNotEmpty({ message: 'Le prénom est obligatoire' })
    @IsString({ message: 'Le prénom doit être une chaîne de caractères' })
    @MaxLength(100, { message: 'Le prénom ne peut pas dépasser 100 caractères' })
    firstName: string;

    // Nom
    @IsNotEmpty({ message: 'Le nom est obligatoire' })
    @IsString({ message: 'Le nom doit être une chaîne de caractères' })
    @MaxLength(100, { message: 'Le nom ne peut pas dépasser 100 caractères' })
    name: string;

    // Email
    @IsNotEmpty({ message: 'L’email est obligatoire' })
    @IsEmail({}, { message: 'L’email doit être valide' })
    @MaxLength(150, { message: 'L’email ne peut pas dépasser 150 caractères' })
    mail: string;

    // Mot de passe
    @IsNotEmpty({ message: 'Le mot de passe est obligatoire' })
    @IsString({ message: 'Le mot de passe doit être une chaîne de caractères' })
    @Length(6, 255, { message: 'Le mot de passe doit contenir entre 6 et 255 caractères' })
    password: string;

    // Date de naissance (optionnelle)
    @IsOptional()
    @IsDateString({}, { message: 'La date de naissance doit être une date valide' })
    birthDate?: string;
}
