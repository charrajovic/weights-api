import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.userService.findByEmail(email);
    if (user && await bcrypt.compare(pass, user.password)) {
      const { password, name, lastname, ...rest } = user;

      const username = `${name} ${lastname}`;

      return { ...rest, username };
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, username: `${user.name} ${user.lastname}`  };
    return {
      access_token: this.jwtService.sign(user),
      user,
    };
  }
}
