import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, JoinColumn, OneToMany
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';

@Entity('masters')
export class Master {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => Category, { eager: true, nullable: true })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column({ name: 'category_id', nullable: true })
  categoryId: number;

  @ApiProperty({ required: false })
  @Column({ type: 'text', nullable: true })
  bio: string;

  @ApiProperty({ example: 5 })
  @Column({ name: 'experience_years', default: 0 })
  experienceYears: number;

  @ApiProperty({ example: 50000 })
  @Column({ name: 'hourly_rate', default: 0 })
  hourlyRate: number;

  @ApiProperty({ example: 'Toshkent' })
  @Column({ length: 100, nullable: true })
  city: string;

  @ApiProperty({ example: 'Yunusobod' })
  @Column({ length: 100, nullable: true })
  district: string;

  @ApiProperty({ example: false })
  @Column({ name: 'is_verified', default: false })
  isVerified: boolean;

  @ApiProperty({ example: true })
  @Column({ name: 'is_available', default: true })
  isAvailable: boolean;

  @ApiProperty({ example: 4.5 })
  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  rating: number;

  @ApiProperty({ example: 12 })
  @Column({ name: 'total_reviews', default: 0 })
  totalReviews: number;

  @ApiProperty({ example: 30 })
  @Column({ name: 'total_orders', default: 0 })
  totalOrders: number;

  @ApiProperty({ type: [String], required: false })
  @Column({ name: 'portfolio_urls', type: 'text', array: true, nullable: true })
  portfolioUrls: string[];

  @ApiProperty()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
