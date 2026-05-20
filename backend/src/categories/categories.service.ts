import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';

@Injectable()
export class CategoriesService {
  constructor(@InjectRepository(Category) private repo: Repository<Category>) {}

  async findAll() {
    const raw = await this.repo
      .createQueryBuilder('c')
      .leftJoin('masters', 'm', 'm.category_id = c.id AND m.is_available = true')
      .addSelect('COUNT(m.id)', 'masterCount')
      .where('c.is_active = true')
      .groupBy('c.id')
      .orderBy('c.id', 'ASC')
      .getRawMany();

    // Normalize raw result to consistent shape
    const categories = raw.map((r) => ({
      id: r.c_id,
      name: r.c_name,
      nameUz: r.c_name_uz,
      icon: r.c_icon,
      slug: r.c_slug,
      description: r.c_description,
      isActive: r.c_is_active,
      createdAt: r.c_created_at,
      masterCount: parseInt(r.masterCount) || 0,
    }));

    return { categories };
  }

  async findBySlug(slug: string) {
    const category = await this.repo.findOne({ where: { slug, isActive: true } });
    if (!category) throw new NotFoundException('Kategoriya topilmadi');
    return category;
  }
}
