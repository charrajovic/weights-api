import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin' })
  email: string;

  @ApiProperty({ example: 'password123' })
  password: string;
}
