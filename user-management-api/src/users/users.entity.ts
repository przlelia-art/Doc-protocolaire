import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, } from 'typeorm';

@Entity({ name: 'user' }) // Nom de la table en base de données
export class User {
    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({ name: 'first_name', length: 100 })
    first_name: string; // Prénom de l'utilisateur

    @Column({ name: 'name', length: 100 })
    name: string; // Nom de famille de l'utilisateur

    @Index({ unique: true })
    @Column({ name: 'mail', length: 150 })
    mail: string; // Email unique pour chaque utilisateur

    // Mot de passe haché, non retourné par défaut dans les requêtes
    @Column({ name: 'password', length: 255, select: false })
    password: string;

    @Column({ name: 'birth_date', type: 'date', nullable: true })
    birth_date: string; // Date de naissance (optionnelle)

    // Date de création automatique
    @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    })
    createdAt: Date;

    // Date de mise à jour automatique
    @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;
}
