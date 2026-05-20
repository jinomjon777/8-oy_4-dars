import { MastersService } from './masters.service';
import { QueryMastersDto } from './dto/query-masters.dto';
import { UpdateMasterDto } from './dto/update-master.dto';
import { User } from '../users/user.entity';
export declare class MastersController {
    private service;
    constructor(service: MastersService);
    findAll(query: QueryMastersDto): Promise<{
        masters: import("./master.entity").Master[];
        total: number;
        page: number;
        pages: number;
    }>;
    getMyOrders(user: User, status?: string): Promise<import("../orders/order.entity").Order[]>;
    updateProfile(user: User, dto: UpdateMasterDto): Promise<import("./master.entity").Master | null>;
    findById(id: number): Promise<{
        master: import("./master.entity").Master;
        reviews: import("../reviews/review.entity").Review[];
    }>;
}
