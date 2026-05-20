import { User } from '../users/user.entity';
import { Master } from '../masters/master.entity';
import { Category } from '../categories/category.entity';
export declare enum OrderStatus {
    PENDING = "pending",
    ACCEPTED = "accepted",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class Order {
    id: number;
    client: User;
    clientId: number;
    master: Master;
    masterId: number;
    category: Category;
    categoryId: number;
    title: string;
    description: string;
    address: string;
    city: string;
    scheduledDate: string;
    scheduledTime: string;
    status: OrderStatus;
    price: number;
    clientPhone: string;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
