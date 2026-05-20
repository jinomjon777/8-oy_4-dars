import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryMastersDto {
  @ApiProperty({ required: false, description: 'Kategoriya slug' })
  @IsOptional() @IsString()
  category?: string;

  @ApiProperty({ required: false, description: 'Shahar' })
  @IsOptional() @IsString()
  city?: string;

  @ApiProperty({ required: false, description: 'Minimal reyting' })
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) @Max(5)
  minRating?: number;

  @ApiProperty({ required: false, default: 1 })
  @IsOptional() @Type(() => Number) @IsNumber() @Min(1)
  page?: number = 1;

  @ApiProperty({ required: false, default: 12 })
  @IsOptional() @Type(() => Number) @IsNumber() @Min(1) @Max(50)
  limit?: number = 12;
}
