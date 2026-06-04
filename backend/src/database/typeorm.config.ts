import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { CategoryEntity } from '../modules/categories/entities/category.entity';
import { EventEntity } from '../modules/events/entities/event.entity';

export const typeOrmConfig = (): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USERNAME ?? 'postgres',
  password: process.env.DB_PASSWORD ?? 'postgres',
  database: process.env.DB_DATABASE ?? 'ems',
  entities: [CategoryEntity, EventEntity],
  synchronize: process.env.NODE_ENV !== 'production',
});
