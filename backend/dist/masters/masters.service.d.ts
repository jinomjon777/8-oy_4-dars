import { Repository } from 'typeorm';
import { Master } from './master.entity';
import { Order } from '../orders/order.entity';
import { Review } from '../reviews/review.entity';
import { QueryMastersDto } from './dto/query-masters.dto';
import { UpdateMasterDto } from './dto/update-master.dto';
export declare class MastersService {
    private mastersRepo;
    private ordersRepo;
    private reviewsRepo;
    constructor(mastersRepo: Repository<Master>, ordersRepo: Repository<Order>, reviewsRepo: Repository<Review>);
    findAll(query: QueryMastersDto): Promise<{
        masters: Master[];
        total: number;
        page: number;
        pages: number;
    }>;
    findById(id: number): Promise<{
        master: Master;
        reviews: Review[];
    }>;
    updateProfile(userId: number, dto: UpdateMasterDto): Promise<Master | null>;
    getMasterOrders(userId: number, status?: string): Promise<Order[]>;
}
