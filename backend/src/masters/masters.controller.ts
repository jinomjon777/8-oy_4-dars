import { Controller, Get, Param, Put, Body, UseGuards, Query, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { MastersService } from './masters.service';
import { QueryMastersDto } from './dto/query-masters.dto';
import { UpdateMasterDto } from './dto/update-master.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@ApiTags('Masters')
@Controller('masters')
export class MastersController {
  constructor(private service: MastersService) {}

  @Get()
  @ApiOperation({ summary: 'Barcha ustalar (filter bilan)' })
  findAll(@Query() query: QueryMastersDto) {
    return this.service.findAll(query);
  }

  // MUHIM: /my/orders /:id dan OLDIN kelishi kerak
  @Get('my/orders')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Ustaning buyurtmalari' })
  @ApiQuery({ name: 'status', required: false })
  getMyOrders(@CurrentUser() user: User, @Query('status') status?: string) {
    return this.service.getMasterOrders(user.id, status);
  }

  @Put('profile/update')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Usta profilini yangilash' })
  updateProfile(@CurrentUser() user: User, @Body() dto: UpdateMasterDto) {
    return this.service.updateProfile(user.id, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: "Bitta usta ma'lumoti" })
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.service.findById(id);
  }
}
