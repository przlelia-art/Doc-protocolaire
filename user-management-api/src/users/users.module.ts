import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './users.entity';

@Module({
  imports: [
    // On importe l'entité User dans le module pour TypeORM
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [UsersController], // On associe le controller
  providers: [UsersService], // On associe le service
  exports: [UsersService], // Si d'autres modules veulent utiliser UsersService
})
export class UsersModule {}
