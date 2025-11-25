import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create_user.dto';

// UpdateUserDto reprend tous les champs de CreateUserDto mais en optionnel
export class UpdateUserDto extends PartialType(CreateUserDto) {}
