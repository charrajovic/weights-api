// src/weights/weight.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity('weights')
export class Weight {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('float')
  value: number;

  @Column()
  date: string;

  @Column()
  time: string;

  @Column({ default: '' })
  notes: string;

  @ManyToOne(() => User, (user) => user.weights, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
