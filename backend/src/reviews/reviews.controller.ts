import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ReviewsService } from './reviews.service';

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewsController {
  constructor(private service: ReviewsService) {}

  @Get('master/:masterId')
  @ApiOperation({ summary: 'Usta sharhlari' })
  findByMaster(@Param('masterId', ParseIntPipe) masterId: number) {
    return this.service.findByMaster(masterId);
  }
}
