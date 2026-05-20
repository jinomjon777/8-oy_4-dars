import { Repository } from 'typeorm';
import { Category } from './category.entity';
export declare class CategoriesService {
    private repo;
    constructor(repo: Repository<Category>);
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
    findBySlug(slug: string): Promise<Category>;
}
