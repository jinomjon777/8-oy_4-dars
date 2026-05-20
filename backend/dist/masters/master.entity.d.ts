import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';
export declare class Master {
    id: number;
    user: User;
    userId: number;
    category: Category;
    categoryId: number;
    bio: string;
    experienceYears: number;
    hourlyRate: number;
    city: string;
    district: string;
    isVerified: boolean;
    isAvailable: boolean;
    rating: number;
    totalReviews: number;
    totalOrders: number;
    portfolioUrls: string[];
    createdAt: Date;
    updatedAt: Date;
}
