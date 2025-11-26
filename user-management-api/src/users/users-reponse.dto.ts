import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
    // Identifiant unique de l'utilisateur
    @ApiProperty()
    id: number;

    // Prénom de l'utilisateur
    @ApiProperty()
    first_name: string;

    // Nom de famille de l'utilisateur
    @ApiProperty()
    name: string;

    // Adresse email de l'utilisateur
    @ApiProperty()
    mail: string;

    // Date de naissance de l'utilisateur (optionnelle)
    @ApiProperty({ required: false })
    birth_date?: string;

    // Date de création de l'utilisateur dans la base
    @ApiProperty()
    createdAt: Date;

    // Date de dernière mise à jour des informations de l'utilisateur
    @ApiProperty()
    updatedAt: Date;
}
