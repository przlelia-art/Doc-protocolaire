import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // variables d'environnement
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mariadb',
        host: config.get<string>('db_type'),
        port: config.get<number>('db_port'),
        username: config.get<string>('db_user'),
        password: config.get<string>('db_password'),
        database: config.get<string>('db_name'),
        autoLoadEntities: true, // charge automatiquement les entités
        synchronize: true, // synchronise les tables automatiquement
      }),
    }),
    UsersModule, // seul module utilisé pour l'instant
  ],
})
export class AppModule {}

