import { CategoriesService } from './categories.service';
export declare class CategoriesController {
    private service;
    constructor(service: CategoriesService);
    findAll(): Promise<{
        categories: {
            id: any;
            name: any;
            nameUz: any;
            icon: any;
            slug: any;
            description: any;
            isActive: any;
            createdAt: any;
            masterCount: number;
        }[];
    }>;
    findBySlug(slug: string): Promise<import("./category.entity").Category>;
}
