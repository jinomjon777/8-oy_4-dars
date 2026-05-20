import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { User } from '../users/user.entity';
export declare class OrdersController {
    private service;
    constructor(service: OrdersService);
    getMyOrders(user: User, status?: string): Promise<import("./order.entity").Order[]>;
    addReview(user: User, orderId: number, rating: number, comment?: string): Promise<{
        review: import("../reviews/review.entity").Review[];
    }>;
    create(user: User, dto: CreateOrderDto): Promise<{
        message: string;
        order: import("./order.entity").Order[];
    }>;
    updateStatus(user: User, id: number, dto: UpdateOrderStatusDto): Promise<{
        order: import("./order.entity").Order;
    }>;
}
