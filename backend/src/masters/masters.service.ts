import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Master } from './master.entity';
import { Order } from '../orders/order.entity';
import { Review } from '../reviews/review.entity';
import { User } from '../users/user.entity';
import { QueryMastersDto } from './dto/query-masters.dto';
import { UpdateMasterDto } from './dto/update-master.dto';

@Injectable()
export class MastersService {
  constructor(
    @InjectRepository(Master) private mastersRepo: Repository<Master>,
    @InjectRepository(Order) private ordersRepo: Repository<Order>,
    @InjectRepository(Review) private reviewsRepo: Repository<Review>,
  ) {}

  async findAll(query: QueryMastersDto) {
    const { category, city, minRating, page = 1, limit = 12 } = query;
    const offset = (page - 1) * limit;

    const qb = this.mastersRepo
      .createQueryBuilder('m')
      .leftJoinAndSelect('m.user', 'u')
      .leftJoinAndSelect('m.category', 'c')
      .where('m.isAvailable = :available', { available: true });

    if (category) qb.andWhere('c.slug = :category', { category });
    if (city) qb.andWhere('m.city ILIKE :city', { city: `%${city}%` });
    if (minRating) qb.andWhere('m.rating >= :minRating', { minRating });

    qb.orderBy('m.isVerified', 'DESC')
      .addOrderBy('m.rating', 'DESC')
      .addOrderBy('m.totalOrders', 'DESC')
      .skip(offset)
      .take(limit);

    const [masters, total] = await qb.getManyAndCount();
    return { masters, total, page, pages: Math.ceil(total / limit) };
  }

  async findById(id: number) {
    const master = await this.mastersRepo.findOne({ where: { id } });
    if (!master) throw new NotFoundException('Usta topilmadi');

    const reviews = await this.reviewsRepo.find({
      where: { masterId: id },
      relations: ['client'],
      order: { createdAt: 'DESC' },
      take: 20,
    });

    return { master, reviews };
  }

  async updateProfile(userId: number, dto: UpdateMasterDto) {
    const master = await this.mastersRepo.findOne({ where: { userId } });
    if (!master) throw new NotFoundException('Usta profili topilmadi');
    await this.mastersRepo.update(master.id, dto as any);
    return this.mastersRepo.findOne({ where: { id: master.id } });
  }

  async getMasterOrders(userId: number, status?: string) {
    const master = await this.mastersRepo.findOne({ where: { userId } });
    if (!master) throw new NotFoundException('Usta topilmadi');

    const qb = this.ordersRepo
      .createQueryBuilder('o')
      .leftJoinAndSelect('o.client', 'u')
      .leftJoinAndSelect('o.category', 'c')
      .where('o.masterId = :masterId', { masterId: master.id });

    if (status) qb.andWhere('o.status = :status', { status });
    qb.orderBy('o.createdAt', 'DESC');

    return qb.getMany();
  }
}
