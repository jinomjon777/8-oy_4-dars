import {
  Controller, Get, Post, Put, Body, Param, UseGuards,
  Query, ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery, ApiBody } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class OrdersController {
  constructor(private service: OrdersService) {}

  // MUHIM: /my va /review static routelar /:id dan OLDIN kelishi kerak
  @Get('my')
  @ApiOperation({ summary: 'Mijozning buyurtmalari' })
  @ApiQuery({ name: 'status', required: false })
  getMyOrders(@CurrentUser() user: User, @Query('status') status?: string) {
    return this.service.getClientOrders(user, status);
  }

  @Post('review')
  @ApiOperation({ summary: 'Sharh qoldirish' })
  @ApiBody({
    schema: {
      properties: {
        orderId: { type: 'number' },
        rating: { type: 'number', minimum: 1, maximum: 5 },
        comment: { type: 'string' },
      },
      required: ['orderId', 'rating'],
    },
  })
  addReview(
    @CurrentUser() user: User,
    @Body('orderId', ParseIntPipe) orderId: number,
    @Body('rating', ParseIntPipe) rating: number,
    @Body('comment') comment?: string,
  ) {
    return this.service.addReview(user, orderId, rating, comment);
  }

  @Post()
  @ApiOperation({ summary: 'Buyurtma yaratish' })
  create(@CurrentUser() user: User, @Body() dto: CreateOrderDto) {
    return this.service.create(user, dto);
  }

  @Put(':id/status')
  @ApiOperation({ summary: "Buyurtma statusini o'zgartirish" })
  updateStatus(
    @CurrentUser() user: User,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.service.updateStatus(user, id, dto);
  }
}
