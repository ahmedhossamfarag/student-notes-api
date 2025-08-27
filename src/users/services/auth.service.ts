import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../entities/user.entity';


@Injectable()
export class AuthService {
  private readonly secrtet: string = process.env.JWT_SECRET || 'secret';

  constructor(private jwtService: JwtService) {}

  async getToken(user: User) {
    const payload = { sub: user.id, email: user.email };
    return await this.jwtService.signAsync(payload, {secret: this.secrtet, expiresIn: '1d'});
  }

  async virifyToken(token: string) {
    return this.jwtService.verifyAsync(token, {secret: this.secrtet});
  }
}
