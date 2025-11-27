import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create_user.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

// UpdateUserDto reprend tous les champs de CreateUserDto mais en optionnel
export class UpdateUserDto extends PartialType(CreateUserDto) {
    // si tu veux ajouter des commentaires swagger supplémentaires ou champs spécifiques, fais-le ici.
    // Par exemple ré-déclarer birth_date comme optionnel explicitement (facultatif car PartialType le fait déjà)
    @ApiPropertyOptional({ description: "User's birth date (YYYY-MM-DD)", example: '1992-07-14' })
    @IsOptional()
    birth_date?: string;
}
