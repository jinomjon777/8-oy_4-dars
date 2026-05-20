import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn, Check
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/user.entity';
import { Master } from '../masters/master.entity';
import { Order } from '../orders/order.entity';

@Entity('reviews')
@Check('"rating" BETWEEN 1 AND 5')
export class Review {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Order)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({ name: 'order_id' })
  orderId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'client_id' })
  client: User;

  @Column({ name: 'client_id' })
  clientId: number;

  @ManyToOne(() => Master)
  @JoinColumn({ name: 'master_id' })
  master: Master;

  @Column({ name: 'master_id' })
  masterId: number;

  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  @Column()
  rating: number;

  @ApiProperty({ required: false })
  @Column({ type: 'text', nullable: true })
  comment: string;

  @ApiProperty()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
