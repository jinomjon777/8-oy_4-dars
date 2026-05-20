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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Master = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const user_entity_1 = require("../users/user.entity");
const category_entity_1 = require("../categories/category.entity");
let Master = class Master {
    id;
    user;
    userId;
    category;
    categoryId;
    bio;
    experienceYears;
    hourlyRate;
    city;
    district;
    isVerified;
    isAvailable;
    rating;
    totalReviews;
    totalOrders;
    portfolioUrls;
    createdAt;
    updatedAt;
};
exports.Master = Master;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Master.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { eager: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], Master.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], Master.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => category_entity_1.Category, { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'category_id' }),
    __metadata("design:type", category_entity_1.Category)
], Master.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'category_id', nullable: true }),
    __metadata("design:type", Number)
], Master.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Master.prototype, "bio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5 }),
    (0, typeorm_1.Column)({ name: 'experience_years', default: 0 }),
    __metadata("design:type", Number)
], Master.prototype, "experienceYears", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 50000 }),
    (0, typeorm_1.Column)({ name: 'hourly_rate', default: 0 }),
    __metadata("design:type", Number)
], Master.prototype, "hourlyRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Toshkent' }),
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    __metadata("design:type", String)
], Master.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Yunusobod' }),
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    __metadata("design:type", String)
], Master.prototype, "district", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    (0, typeorm_1.Column)({ name: 'is_verified', default: false }),
    __metadata("design:type", Boolean)
], Master.prototype, "isVerified", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    (0, typeorm_1.Column)({ name: 'is_available', default: true }),
    __metadata("design:type", Boolean)
], Master.prototype, "isAvailable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 4.5 }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 3, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Master.prototype, "rating", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12 }),
    (0, typeorm_1.Column)({ name: 'total_reviews', default: 0 }),
    __metadata("design:type", Number)
], Master.prototype, "totalReviews", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 30 }),
    (0, typeorm_1.Column)({ name: 'total_orders', default: 0 }),
    __metadata("design:type", Number)
], Master.prototype, "totalOrders", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String], required: false }),
    (0, typeorm_1.Column)({ name: 'portfolio_urls', type: 'text', array: true, nullable: true }),
    __metadata("design:type", Array)
], Master.prototype, "portfolioUrls", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Master.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Master.prototype, "updatedAt", void 0);
exports.Master = Master = __decorate([
    (0, typeorm_1.Entity)('masters')
], Master);
//# sourceMappingURL=master.entity.js.map