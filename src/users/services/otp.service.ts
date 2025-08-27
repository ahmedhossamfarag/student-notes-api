import { Injectable } from '@nestjs/common';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { UserOTP } from '../entities/otp.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { HashingService } from './hashing.service';

@Injectable()
export class OTPService {
  private readonly oTPSize = 6;
  private readonly oTPDuration = 24 * 60 * 60 * 1000;


  constructor(
    @InjectRepository(UserOTP) private oTPRepository: Repository<UserOTP>,
    private hashingService: HashingService,
  ) {}

  async createOTPForUser(user: User) {
    const oTPRecord = new UserOTP();
    oTPRecord.email = user.email;
    const oTP = this.generateOTP();
    oTPRecord.otp = await this.hashingService.hashPassword(oTP);
    await this.oTPRepository.save(oTPRecord);
    return oTP;
  }
  async verifyOTP(oTP: string, email: string) {
    const oTPRecord = await this.oTPRepository.findOne({ where: { email }, order: { createdAt: 'DESC' } });
    console.log(oTPRecord);
    if (!oTPRecord) {
      return false;
    }
    const current = new Date();
    const diff = current.getTime() - oTPRecord.createdAt.getTime();
    if (diff > this.oTPDuration) {
      await this.oTPRepository.delete({email});
      return false;
    }
    console.log(await this.hashingService.testPassword(oTP, oTPRecord.otp))
    if (await this.hashingService.testPassword(oTP, oTPRecord.otp)) {
      await this.oTPRepository.delete({email});
      return true;
    }
    return false;
  }

  private generateOTP() {
    return Math.random().toString(10).substring(2, 2 + this.oTPSize);
  }
}
