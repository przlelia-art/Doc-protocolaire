import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
    // Identifiant unique de l'utilisateur
    @ApiProperty({description: "ID unique de l'utilisateur"})
    id: number;

    // Prénom de l'utilisateur
    @ApiProperty({description: "Prénom de l'utilisateur"})
    first_name: string;

    // Nom de famille de l'utilisateur
    @ApiProperty({description: "Nom de famille de l'utilisateur"})
    name: string;

    // Adresse email de l'utilisateur
    @ApiProperty({description: "Adresse mail de l'utilisateur"})
    mail: string;

    // Date de naissance de l'utilisateur (optionnelle)
    @ApiProperty({ description: "Date de naissance de l'utilsateur",required: false })
    birth_date?: string;

    // Date de création de l'utilisateur dans la base
    @ApiProperty({description: "Date de création de l'utilisateur"})
    createdAt: Date;

    // Date de dernière mise à jour des informations de l'utilisateur
    @ApiProperty({description: "Date de dernière mise à jour de l'utilisateur"})
    updatedAt: Date;
}
