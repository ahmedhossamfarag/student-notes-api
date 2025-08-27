import { Injectable } from '@nestjs/common';
import * as bycrypt from 'bcrypt';

@Injectable()
export class HashingService {
  static SALT_ROUNDS = 10;


  async hashPassword(password: string): Promise<string> {
    const hashedPassword = await bycrypt.hash(password, HashingService.SALT_ROUNDS);
    return hashedPassword;
  }

  async testPassword(password: string, hashedPassword: string): Promise<boolean> {
    const isMatch = await bycrypt.compare(password, hashedPassword);
    return isMatch;
  }
}
