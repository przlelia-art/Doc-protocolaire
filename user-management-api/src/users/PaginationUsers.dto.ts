import { IsOptional, IsNumberString } from 'class-validator';

export class PaginationDto {
    @IsOptional()
    @IsNumberString({}, { message: 'Limit doit être un nombre' })
    limit?: string;

    @IsOptional()
    @IsNumberString({}, { message: 'Offset doit être un nombre' })
    offset?: string;
}
