export declare enum UserRole {
    CLIENT = "client",
    MASTER = "master",
    ADMIN = "admin"
}
export declare class User {
    id: number;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    avatarUrl: string;
    city: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
