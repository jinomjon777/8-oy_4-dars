import { Repository } from 'typeorm';
import { Review } from './review.entity';
export declare class ReviewsService {
    private repo;
    constructor(repo: Repository<Review>);
    findByMaster(masterId: number): Promise<Review[]>;
}
