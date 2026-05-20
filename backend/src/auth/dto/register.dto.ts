import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsEmail, IsEnum, MinLength, Matches } from 'class-validator';
import { UserRole } from '../../users/user.entity';

export class RegisterDto {
  @ApiProperty({ example: 'Akbar' })
  @IsString() @IsNotEmpty()
  firstName: string;

  @ApiProperty({ example: 'Toshmatov' })
  @IsString() @IsNotEmpty()
  lastName: string;

  @ApiProperty({ example: '+998901234567' })
  @IsString()
  @Matches(/^\+998[0-9]{9}$/, { message: "Telefon +998XXXXXXXXX formatida bo'lishi kerak" })
  phone: string;

  @ApiProperty({ example: 'akbar@example.com', required: false })
  @IsOptional() @IsEmail()
  email?: string;

  @ApiProperty({ example: 'password123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: [UserRole.CLIENT, UserRole.MASTER], example: UserRole.CLIENT, required: false })
  @IsOptional() @IsEnum([UserRole.CLIENT, UserRole.MASTER])
  role?: UserRole;

  @ApiProperty({ example: 'Toshkent', required: false })
  @IsOptional() @IsString()
  city?: string;
}
