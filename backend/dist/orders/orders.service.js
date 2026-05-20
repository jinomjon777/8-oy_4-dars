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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./order.entity");
const master_entity_1 = require("../masters/master.entity");
const review_entity_1 = require("../reviews/review.entity");
const user_entity_1 = require("../users/user.entity");
let OrdersService = class OrdersService {
    ordersRepo;
    mastersRepo;
    reviewsRepo;
    constructor(ordersRepo, mastersRepo, reviewsRepo) {
        this.ordersRepo = ordersRepo;
        this.mastersRepo = mastersRepo;
        this.reviewsRepo = reviewsRepo;
    }
    async create(user, dto) {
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
        });
        const saved = await this.ordersRepo.save(order);
        return { message: 'Buyurtma yaratildi', order: saved };
    }
    async getClientOrders(user, status) {
        const qb = this.ordersRepo
            .createQueryBuilder('o')
            .leftJoinAndSelect('o.master', 'm')
            .leftJoinAndSelect('m.user', 'mu')
            .leftJoinAndSelect('o.category', 'c')
            .where('o.clientId = :clientId', { clientId: user.id });
        if (status)
            qb.andWhere('o.status = :status', { status });
        qb.orderBy('o.createdAt', 'DESC');
        return qb.getMany();
    }
    async updateStatus(user, id, dto) {
        const order = await this.ordersRepo.findOne({ where: { id } });
        if (!order)
            throw new common_1.NotFoundException('Buyurtma topilmadi');
        const master = await this.mastersRepo.findOne({ where: { userId: user.id } });
        const masterId = master?.id;
        if (user.role !== user_entity_1.UserRole.ADMIN) {
            const isMaster = masterId && order.masterId === masterId;
            const isClient = order.clientId === user.id;
            if (!isMaster && !isClient) {
                throw new common_1.ForbiddenException("Ruxsat yo'q");
            }
            if (isClient && !isMaster) {
                if (dto.status !== order_entity_1.OrderStatus.CANCELLED) {
                    throw new common_1.ForbiddenException("Mijoz faqat buyurtmani bekor qila oladi");
                }
                if (order.status !== order_entity_1.OrderStatus.PENDING) {
                    throw new common_1.BadRequestException("Faqat kutilayotgan buyurtmani bekor qilish mumkin");
                }
            }
        }
        const prevStatus = order.status;
        order.status = dto.status;
        if (dto.price !== undefined)
            order.price = dto.price;
        await this.ordersRepo.save(order);
        if (dto.status === order_entity_1.OrderStatus.COMPLETED &&
            prevStatus !== order_entity_1.OrderStatus.COMPLETED &&
            order.masterId) {
            await this.mastersRepo.increment({ id: order.masterId }, 'totalOrders', 1);
        }
        return { order };
    }
    async addReview(user, orderId, rating, comment) {
        const order = await this.ordersRepo.findOne({
            where: { id: orderId, clientId: user.id, status: order_entity_1.OrderStatus.COMPLETED },
        });
        if (!order)
            throw new common_1.BadRequestException('Buyurtma topilmadi yoki yakunlanmagan');
        if (!order.masterId)
            throw new common_1.BadRequestException("Bu buyurtmada usta yo'q");
        const existing = await this.reviewsRepo.findOne({ where: { orderId } });
        if (existing)
            throw new common_1.BadRequestException('Siz allaqachon sharh qoldirgan siz');
        if (rating < 1 || rating > 5)
            throw new common_1.BadRequestException('Reyting 1 dan 5 gacha bo\'lishi kerak');
        const review = this.reviewsRepo.create({
            orderId,
            clientId: user.id,
            masterId: order.masterId,
            rating,
            comment,
        });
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
        });
        return { review };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(master_entity_1.Master)),
    __param(2, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrdersService);
//# sourceMappingURL=orders.service.js.map