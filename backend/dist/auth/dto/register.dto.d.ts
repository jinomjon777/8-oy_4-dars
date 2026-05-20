import { UserRole } from '../../users/user.entity';
export declare class RegisterDto {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
    password: string;
    role?: UserRole;
    city?: string;
}
