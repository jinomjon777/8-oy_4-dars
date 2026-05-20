import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';

@Injectable()
export class ReviewsService {
  constructor(@InjectRepository(Review) private repo: Repository<Review>) {}

  async findByMaster(masterId: number) {
    return this.repo.find({
      where: { masterId },
      relations: ['client'],
      order: { createdAt: 'DESC' },
      take: 20,
    });
  }
}
