import {
  Injectable, NotFoundException, ForbiddenException, BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './order.entity';
import { Master } from '../masters/master.entity';
import { Review } from '../reviews/review.entity';
import { User, UserRole } from '../users/user.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private ordersRepo: Repository<Order>,
    @InjectRepository(Master) private mastersRepo: Repository<Master>,
    @InjectRepository(Review) private reviewsRepo: Repository<Review>,
  ) {}

  async create(user: User, dto: CreateOrderDto) {
    const order = this.ordersRepo.create({
      clientId: user.id,
      masterId: dto.masterId || null,
      categoryId: dto.categoryId,
      title: dto.title,
      description: dto.description,
      address: dto.address,
      city: dto.city || user.city,
      scheduledDate: dto.scheduledDate,
      scheduledTime: dto.scheduledTime,
      clientPhone: dto.clientPhone || user.phone,
      notes: dto.notes,
    } as any);
    const saved = await this.ordersRepo.save(order);
    return { message: 'Buyurtma yaratildi', order: saved };
  }

  async getClientOrders(user: User, status?: string) {
    const qb = this.ordersRepo
      .createQueryBuilder('o')
      .leftJoinAndSelect('o.master', 'm')
      .leftJoinAndSelect('m.user', 'mu')
      .leftJoinAndSelect('o.category', 'c')
      .where('o.clientId = :clientId', { clientId: user.id });
    if (status) qb.andWhere('o.status = :status', { status });
    qb.orderBy('o.createdAt', 'DESC');
    return qb.getMany();
  }

  async updateStatus(user: User, id: number, dto: UpdateOrderStatusDto) {
    const order = await this.ordersRepo.findOne({ where: { id } });
    if (!order) throw new NotFoundException('Buyurtma topilmadi');

    const master = await this.mastersRepo.findOne({ where: { userId: user.id } });
    const masterId = master?.id;

    if (user.role !== UserRole.ADMIN) {
      const isMaster = masterId && order.masterId === masterId;
      const isClient = order.clientId === user.id;

      if (!isMaster && !isClient) {
        throw new ForbiddenException("Ruxsat yo'q");
      }

      // Mijoz faqat bekor qila oladi
      if (isClient && !isMaster) {
        if (dto.status !== OrderStatus.CANCELLED) {
          throw new ForbiddenException("Mijoz faqat buyurtmani bekor qila oladi");
        }
        if (order.status !== OrderStatus.PENDING) {
          throw new BadRequestException("Faqat kutilayotgan buyurtmani bekor qilish mumkin");
        }
      }
    }

    const prevStatus = order.status;
    order.status = dto.status;
    if (dto.price !== undefined) order.price = dto.price;
    await this.ordersRepo.save(order);

    // Faqat completed bo'lganda va master mavjud bo'lsa increment
    if (
      dto.status === OrderStatus.COMPLETED &&
      prevStatus !== OrderStatus.COMPLETED &&
      order.masterId
    ) {
      await this.mastersRepo.increment({ id: order.masterId }, 'totalOrders', 1);
    }

    return { order };
  }

  async addReview(user: User, orderId: number, rating: number, comment?: string) {
    const order = await this.ordersRepo.findOne({
      where: { id: orderId, clientId: user.id, status: OrderStatus.COMPLETED },
    });
    if (!order) throw new BadRequestException('Buyurtma topilmadi yoki yakunlanmagan');
    if (!order.masterId) throw new BadRequestException("Bu buyurtmada usta yo'q");

    const existing = await this.reviewsRepo.findOne({ where: { orderId } });
    if (existing) throw new BadRequestException('Siz allaqachon sharh qoldirgan siz');

    if (rating < 1 || rating > 5) throw new BadRequestException('Reyting 1 dan 5 gacha bo\'lishi kerak');

    const review = this.reviewsRepo.create({
      orderId,
      clientId: user.id,
      masterId: order.masterId,
      rating,
      comment,
    } as any);
    await this.reviewsRepo.save(review);

    const raw = await this.reviewsRepo
      .createQueryBuilder('r')
      .select('AVG(r.rating)', 'avg')
      .addSelect('COUNT(r.id)', 'count')
      .where('r.masterId = :masterId', { masterId: order.masterId })
      .getRawOne();

    await this.mastersRepo.update(order.masterId, {
      rating: parseFloat(raw.avg) || 0,
      totalReviews: parseInt(raw.count) || 0,
    } as any);

    return { review };
  }
}
