import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('categories')
export class Category {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Elektrik' })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({ example: 'Elektrik ustasi' })
  @Column({ name: 'name_uz', length: 100, nullable: true })
  nameUz: string;

  @ApiProperty({ example: '⚡' })
  @Column({ length: 10, nullable: true })
  icon: string;

  @ApiProperty({ example: 'elektrik' })
  @Column({ length: 100, unique: true })
  slug: string;

  @ApiProperty({ required: false })
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ example: true })
  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @ApiProperty()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
