export const UserRole = {
  CLIENT: 'client',
  MASTER: 'master',
  ADMIN: 'admin',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const OrderStatus = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  role: UserRole;
  avatarUrl?: string;
  city?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  nameUz?: string;
  icon?: string;
  slug: string;
  masterCount?: number;
}

export interface Master {
  id: number;
  user: User;
  userId?: number;
  category?: Category;
  bio?: string;
  experienceYears: number;
  hourlyRate: number;
  city?: string;
  district?: string;
  isVerified: boolean;
  isAvailable: boolean;
  rating: number;
  totalReviews: number;
  totalOrders: number;
  portfolioUrls?: string[];
  createdAt: string;
}

export interface Order {
  id: number;
  client?: User;
  clientId?: number;
  master?: Master;
  masterId?: number;
  category: Category;
  title: string;
  description?: string;
  address?: string;
  city?: string;
  scheduledDate?: string;
  scheduledTime?: string;
  status: OrderStatus;
  price?: number;
  clientPhone?: string;
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: number;
  client: User;
  masterId: number;
  orderId: number;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface PaginatedMasters {
  masters: Master[];
  total: number;
  page: number;
  pages: number;
}
