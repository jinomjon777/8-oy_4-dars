import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { User } from '../users/user.entity';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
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
        masterProfile: import("../masters/master.entity").Master | null;
    }>;
    updateProfile(user: User, dto: UpdateProfileDto): Promise<{
        user: any;
    }>;
}
