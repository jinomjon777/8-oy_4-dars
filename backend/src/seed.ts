import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getDataSourceToken } from '@nestjs/typeorm';
import { seedCategories } from './categories/categories.seed';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(getDataSourceToken());
  console.log('🌱 Seed boshlandi...');
  await seedCategories(dataSource);
  console.log('✅ Seed yakunlandi!');
  await app.close();
}
bootstrap();
