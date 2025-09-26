// src/weights/weights.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Weight } from './entities/weight.entity';
import { Repository } from 'typeorm';
import { CreateWeightDto } from './dtos/create-weight.dto';
import { UpdateWeightDto } from './dtos/update-weight.dto';

@Injectable()
export class WeightsService {
  constructor(
    @InjectRepository(Weight)
    private readonly weightRepo: Repository<Weight>,
  ) {}

  async getWeightsByUser(userId: string): Promise<Weight[]> {
    return this.weightRepo.find({ where: { user: { id: userId } }, order: { date: 'DESC' } });
  }

  async createWeight(userId: string, dto: CreateWeightDto): Promise<Weight> {
    delete dto['id'];
    const weight = this.weightRepo.create({
      ...dto,
      user: { id: userId },
    });
    return this.weightRepo.save(weight);
  }

  async updateWeight(userId: string, id: string, dto: UpdateWeightDto): Promise<Weight> {
    const weight = await this.weightRepo.findOne({ where: { id, user: { id: userId } } });
    if (!weight) throw new NotFoundException('Weight not found');
    Object.assign(weight, dto);
    return this.weightRepo.save(weight);
  }

  async deleteWeight(userId: string, id: string): Promise<void> {
    const weight = await this.weightRepo.findOne({ where: { id, user: { id: userId } } });
    if (!weight) throw new NotFoundException('Weight not found');
    await this.weightRepo.remove(weight);
  }
}
