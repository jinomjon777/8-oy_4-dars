import { ReviewsService } from './reviews.service';
export declare class ReviewsController {
    private service;
    constructor(service: ReviewsService);
    findByMaster(masterId: number): Promise<import("./review.entity").Review[]>;
}
