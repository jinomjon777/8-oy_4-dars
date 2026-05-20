import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User, UserRole } from '../users/user.entity';
import { Master } from '../masters/master.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Master) private mastersRepo: Repository<Master>,
    private jwtService: JwtService,
  ) {}

  private safe(user: User) {
    const { passwordHash: _, ...rest } = user as any;
    return rest;
  }

  async register(dto: RegisterDto) {
    const existing = await this.usersRepo.findOne({ where: { phone: dto.phone } });
    if (existing) throw new BadRequestException("Bu telefon raqam allaqachon ro'yxatdan o'tgan");

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const role = dto.role === UserRole.MASTER ? UserRole.MASTER : UserRole.CLIENT;

    const userEntity = new User();
    userEntity.firstName = dto.firstName;
    userEntity.lastName = dto.lastName;
    userEntity.phone = dto.phone;
    userEntity.email = dto.email!;
    userEntity.passwordHash = passwordHash;
    userEntity.role = role;
    userEntity.city = dto.city!;
    const user = await this.usersRepo.save(userEntity);

    if (role === UserRole.MASTER) {
      const masterEntity = new Master();
      masterEntity.userId = user.id;
      masterEntity.city = dto.city!;
      await this.mastersRepo.save(masterEntity);
    }

    const token = this.jwtService.sign({ userId: user.id });
    return { message: "Ro'yxatdan o'tdingiz", token, user: this.safe(user) };
  }

  async login(dto: LoginDto) {
    const user = await this.usersRepo.findOne({ where: { phone: dto.phone, isActive: true } });
    if (!user) throw new UnauthorizedException("Telefon yoki parol noto'g'ri");

    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) throw new UnauthorizedException("Telefon yoki parol noto'g'ri");

    const token = this.jwtService.sign({ userId: user.id });
    return { message: 'Xush kelibsiz!', token, user: this.safe(user) };
  }

  async getProfile(user: User) {
    let masterProfile: Master | null = null;
    if (user.role === UserRole.MASTER) {
      masterProfile = await this.mastersRepo.findOne({ where: { userId: user.id } });
    }
    return { user: this.safe(user), masterProfile };
  }

  async updateProfile(user: User, dto: UpdateProfileDto) {
    await this.usersRepo.update(user.id, {
      firstName: dto.firstName ?? user.firstName,
      lastName: dto.lastName ?? user.lastName,
      email: dto.email ?? user.email,
      city: dto.city ?? user.city,
      avatarUrl: dto.avatarUrl ?? user.avatarUrl,
    } as any);
    const updated = await this.usersRepo.findOne({ where: { id: user.id } });
    return { user: this.safe(updated!) };
  }
}
