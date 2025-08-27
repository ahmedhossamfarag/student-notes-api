import { Module } from '@nestjs/common';
import { UsersResolver } from './users.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { UsersService } from './services/users.service';
import { AuthService } from './services/auth.service';
import { HashingService } from './services/hashing.service';
import { AuthGuard } from './guards/auth.guard';
import { UserOTP } from './entities/otp.entity';
import { MailingService } from './services/mailing.service';
import { OTPService } from './services/otp.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserOTP]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'secret',
      signOptions: { expiresIn: '60s' },
    }),
  ],
  exports: [UsersService, AuthService, HashingService, MailingService, OTPService, AuthGuard],
  providers: [UsersResolver, UsersService, AuthService, HashingService, MailingService, OTPService, AuthGuard],
})
export class UsersModule { }
