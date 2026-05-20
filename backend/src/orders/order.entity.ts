import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, JoinColumn
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/user.entity';
import { Master } from '../masters/master.entity';
import { Category } from '../categories/category.entity';

export enum OrderStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('orders')
export class Order {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'client_id' })
  client: User;

  @Column({ name: 'client_id' })
  clientId: number;

  @ManyToOne(() => Master, { nullable: true })
  @JoinColumn({ name: 'master_id' })
  master: Master;

  @Column({ name: 'master_id', nullable: true })
  masterId: number;

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column({ name: 'category_id' })
  categoryId: number;

  @ApiProperty({ example: 'Elektr wiring' })
  @Column({ length: 255 })
  title: string;

  @ApiProperty({ required: false })
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ required: false })
  @Column({ length: 500, nullable: true })
  address: string;

  @ApiProperty({ required: false })
  @Column({ length: 100, nullable: true })
  city: string;

  @ApiProperty({ required: false })
  @Column({ name: 'scheduled_date', type: 'date', nullable: true })
  scheduledDate: string;

  @ApiProperty({ required: false })
  @Column({ name: 'scheduled_time', type: 'time', nullable: true })
  scheduledTime: string;

  @ApiProperty({ enum: OrderStatus, example: OrderStatus.PENDING })
  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @ApiProperty({ required: false })
  @Column({ nullable: true })
  price: number;

  @ApiProperty({ required: false })
  @Column({ name: 'client_phone', length: 20, nullable: true })
  clientPhone: string;

  @ApiProperty({ required: false })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
