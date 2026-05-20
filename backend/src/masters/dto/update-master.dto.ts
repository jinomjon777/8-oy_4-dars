import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, IsInt, Min, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateMasterDto {
  @ApiProperty({ required: false }) @IsOptional() @IsString() bio?: string;
  @ApiProperty({ required: false }) @IsOptional() @Type(() => Number) @IsInt() @Min(0) experienceYears?: number;
  @ApiProperty({ required: false }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0) hourlyRate?: number;
  @ApiProperty({ required: false }) @IsOptional() @IsString() city?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() district?: string;
  @ApiProperty({ required: false }) @IsOptional() @Type(() => Number) @IsInt() categoryId?: number;
  @ApiProperty({ required: false, type: [String] }) @IsOptional() @IsArray() portfolioUrls?: string[];
}
