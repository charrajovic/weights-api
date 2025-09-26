// src/weights/dto/create-weight.dto.ts
import { IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateWeightDto {
  @IsNumber()
  value: number;

  @IsString()
  date: string;

  @IsString()
  time: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
