import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';

export enum UserRole {
  CLIENT = 'client',
  MASTER = 'master',
  ADMIN = 'admin',
}

@Entity('users')
export class User {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Akbar' })
  @Column({ name: 'first_name', length: 100 })
  firstName: string;

  @ApiProperty({ example: 'Toshmatov' })
  @Column({ name: 'last_name', length: 100 })
  lastName: string;

  @ApiProperty({ example: '+998901234567' })
  @Column({ length: 20, unique: true })
  phone: string;

  @ApiProperty({ example: 'akbar@example.com', required: false })
  // unique: true olib tashlandi — nullable email bilan conflict bo'lmaydi
  @Column({ length: 150, nullable: true })
  email: string;

  @Exclude()
  @Column({ name: 'password_hash', length: 255 })
  passwordHash: string;

  @ApiProperty({ enum: UserRole, example: UserRole.CLIENT })
  @Column({ type: 'enum', enum: UserRole, default: UserRole.CLIENT })
  role: UserRole;

  @ApiProperty({ required: false })
  @Column({ name: 'avatar_url', length: 500, nullable: true })
  avatarUrl: string;

  @ApiProperty({ example: 'Toshkent', required: false })
  @Column({ length: 100, nullable: true })
  city: string;

  @ApiProperty({ example: true })
  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @ApiProperty()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
