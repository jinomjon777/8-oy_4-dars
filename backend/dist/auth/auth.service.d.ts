import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { Master } from '../masters/master.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
export declare class AuthService {
    private usersRepo;
    private mastersRepo;
    private jwtService;
    constructor(usersRepo: Repository<User>, mastersRepo: Repository<Master>, jwtService: JwtService);
    private safe;
    register(dto: RegisterDto): Promise<{
        message: string;
        token: string;
        user: any;
    }>;
    login(dto: LoginDto): Promise<{
        message: string;
        token: string;
        user: any;
    }>;
    getProfile(user: User): Promise<{
        user: any;
        masterProfile: Master | null;
    }>;
    updateProfile(user: User, dto: UpdateProfileDto): Promise<{
        user: any;
    }>;
}
