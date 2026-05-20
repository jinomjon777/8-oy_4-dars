import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsInt, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderDto {
  @ApiProperty({ required: false }) @IsOptional() @Type(() => Number) @IsInt() masterId?: number;
  @ApiProperty({ example: 1 }) @Type(() => Number) @IsInt() categoryId: number;
  @ApiProperty({ example: 'Elektr ta\'mirlash' }) @IsString() @IsNotEmpty() title: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() description?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() address?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() city?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsDateString() scheduledDate?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() scheduledTime?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() clientPhone?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() notes?: string;
}
