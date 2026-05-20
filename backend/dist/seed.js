"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const typeorm_1 = require("@nestjs/typeorm");
const categories_seed_1 = require("./categories/categories.seed");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const dataSource = app.get((0, typeorm_1.getDataSourceToken)());
    console.log('🌱 Seed boshlandi...');
    await (0, categories_seed_1.seedCategories)(dataSource);
    console.log('✅ Seed yakunlandi!');
    await app.close();
}
bootstrap();
//# sourceMappingURL=seed.js.map