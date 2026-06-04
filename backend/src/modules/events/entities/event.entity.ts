import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CategoryEntity } from '../../categories/entities/category.entity';

@Entity('events')
export class EventEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 255 })
  title!: string;

  @Column('text')
  description!: string;

  @Column('uuid')
  categoryId!: string;

  @ManyToOne(() => CategoryEntity, (category) => category.events, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'categoryId' })
  category!: CategoryEntity;

  @Column({ length: 120 })
  city!: string;

  @Column({ length: 120 })
  country!: string;

  @Column({ length: 255 })
  location!: string;

  @Column('double precision', { default: 0 })
  latitude!: number;

  @Column('double precision', { default: 0 })
  longitude!: number;

  @Column({ type: 'timestamptz' })
  date!: Date;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
