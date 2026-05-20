"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MastersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const master_entity_1 = require("./master.entity");
const order_entity_1 = require("../orders/order.entity");
const review_entity_1 = require("../reviews/review.entity");
let MastersService = class MastersService {
    mastersRepo;
    ordersRepo;
    reviewsRepo;
    constructor(mastersRepo, ordersRepo, reviewsRepo) {
        this.mastersRepo = mastersRepo;
        this.ordersRepo = ordersRepo;
        this.reviewsRepo = reviewsRepo;
    }
    async findAll(query) {
        const { category, city, minRating, page = 1, limit = 12 } = query;
        const offset = (page - 1) * limit;
        const qb = this.mastersRepo
            .createQueryBuilder('m')
            .leftJoinAndSelect('m.user', 'u')
            .leftJoinAndSelect('m.category', 'c')
            .where('m.isAvailable = :available', { available: true });
        if (category)
            qb.andWhere('c.slug = :category', { category });
        if (city)
            qb.andWhere('m.city ILIKE :city', { city: `%${city}%` });
        if (minRating)
            qb.andWhere('m.rating >= :minRating', { minRating });
        qb.orderBy('m.isVerified', 'DESC')
            .addOrderBy('m.rating', 'DESC')
            .addOrderBy('m.totalOrders', 'DESC')
            .skip(offset)
            .take(limit);
        const [masters, total] = await qb.getManyAndCount();
        return { masters, total, page, pages: Math.ceil(total / limit) };
    }
    async findById(id) {
        const master = await this.mastersRepo.findOne({ where: { id } });
        if (!master)
            throw new common_1.NotFoundException('Usta topilmadi');
        const reviews = await this.reviewsRepo.find({
            where: { masterId: id },
            relations: ['client'],
            order: { createdAt: 'DESC' },
            take: 20,
        });
        return { master, reviews };
    }
    async updateProfile(userId, dto) {
        const master = await this.mastersRepo.findOne({ where: { userId } });
        if (!master)
            throw new common_1.NotFoundException('Usta profili topilmadi');
        await this.mastersRepo.update(master.id, dto);
        return this.mastersRepo.findOne({ where: { id: master.id } });
    }
    async getMasterOrders(userId, status) {
        const master = await this.mastersRepo.findOne({ where: { userId } });
        if (!master)
            throw new common_1.NotFoundException('Usta topilmadi');
        const qb = this.ordersRepo
            .createQueryBuilder('o')
            .leftJoinAndSelect('o.client', 'u')
            .leftJoinAndSelect('o.category', 'c')
            .where('o.masterId = :masterId', { masterId: master.id });
        if (status)
            qb.andWhere('o.status = :status', { status });
        qb.orderBy('o.createdAt', 'DESC');
        return qb.getMany();
    }
};
exports.MastersService = MastersService;
exports.MastersService = MastersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(master_entity_1.Master)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(2, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], MastersService);
//# sourceMappingURL=masters.service.js.map