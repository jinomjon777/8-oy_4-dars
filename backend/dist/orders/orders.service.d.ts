import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { Master } from '../masters/master.entity';
import { Review } from '../reviews/review.entity';
import { User } from '../users/user.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
export declare class OrdersService {
    private ordersRepo;
    private mastersRepo;
    private reviewsRepo;
    constructor(ordersRepo: Repository<Order>, mastersRepo: Repository<Master>, reviewsRepo: Repository<Review>);
    create(user: User, dto: CreateOrderDto): Promise<{
        message: string;
        order: Order[];
    }>;
    getClientOrders(user: User, status?: string): Promise<Order[]>;
    updateStatus(user: User, id: number, dto: UpdateOrderStatusDto): Promise<{
        order: Order;
    }>;
    addReview(user: User, orderId: number, rating: number, comment?: string): Promise<{
        review: Review[];
    }>;
}
