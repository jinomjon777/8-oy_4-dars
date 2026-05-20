import { User } from '../users/user.entity';
import { Master } from '../masters/master.entity';
import { Order } from '../orders/order.entity';
export declare class Review {
    id: number;
    order: Order;
    orderId: number;
    client: User;
    clientId: number;
    master: Master;
    masterId: number;
    rating: number;
    comment: string;
    createdAt: Date;
}
