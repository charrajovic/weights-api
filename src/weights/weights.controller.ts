// src/weights/weights.controller.ts
import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Param,
    Body,
    UseGuards,
    Request,
  } from '@nestjs/common';
  import { WeightsService } from './weights.service';
  import { CreateWeightDto } from './dtos/create-weight.dto';
  import { UpdateWeightDto } from './dtos/update-weight.dto';
  import { JwtAuthGuard } from '../auth/jwt-auth.guard';
  
  @UseGuards(JwtAuthGuard)
  @Controller('weights')
  export class WeightsController {
    constructor(private readonly weightsService: WeightsService) {}
  
    @Get()
    async getWeights(@Request() req) {
      return this.weightsService.getWeightsByUser(req.user.id);
    }
  
    @Post()
    async createWeight(@Body() dto: CreateWeightDto, @Request() req) {
      return this.weightsService.createWeight(req.user.id, dto);
    }
  
    @Patch(':id')
    async updateWeight(@Param('id') id: string, @Body() dto: UpdateWeightDto, @Request() req) {
      return this.weightsService.updateWeight(req.user.id, id, dto);
    }
  
    @Delete(':id')
    async deleteWeight(@Param('id') id: string, @Request() req) {
      return this.weightsService.deleteWeight(req.user.id, id);
    }
  }
  