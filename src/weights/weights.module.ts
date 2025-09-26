// src/weights/weights.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WeightsController } from './weights.controller';
import { WeightsService } from './weights.service';
import { Weight } from './entities/weight.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Weight])],
  controllers: [WeightsController],
  providers: [WeightsService],
})
export class WeightsModule {}
