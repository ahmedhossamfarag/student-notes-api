import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { User } from './entities/user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { BadRequestException } from '@nestjs/common';
import { Auth } from './entities/auth.entity';
import { UsersService } from './services/users.service';
import { AuthService } from './services/auth.service';
import { OTPService } from './services/otp.service';
import { VerifyOTPInput } from './dto/verify-otp.input';
import { SignInInput } from './dto/sing-in.input';
import { HashingService } from './services/hashing.service';
import { MailingService } from './services/mailing.service';

@Resolver(() => Auth)
export class UsersResolver {
  constructor(
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
    private readonly tokenService: OTPService,
    private readonly hashingService: HashingService,
    private readonly mailingService: MailingService,
  ) { }

  @Mutation(() => Auth)
  async createUser(@Args('createUserInput') createUserInput: CreateUserInput): Promise<Auth> {
    if (createUserInput.password !== createUserInput.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }
    createUserInput.password = await this.hashingService.hashPassword(createUserInput.password);
    const user = await this.usersService.create(createUserInput);
    const otp = await this.tokenService.createOTPForUser(user);
    await this.mailingService.sendVerificationEmail(user.email, otp);
    return {
      emailVerified: false,
      accessToken: null,
    };
  }


  @Query(() => Auth, { name: 'signIn' })
  async singIn(@Args('singInInput') { email, password }: SignInInput): Promise<Auth> {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    if (! await this.hashingService.testPassword(password, user.password)) {
      throw new BadRequestException('Invalid password');
    }
    return {
      emailVerified: user.emailVerified,
      accessToken: await this.authService.getToken(user)
    };
  }

  @Mutation(() => Auth)
  async verifyOTP(@Args('verifyOTPInput') { email, otp }: VerifyOTPInput) {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    if (await this.tokenService.verifyOTP(otp, user.email)) {
      await this.usersService.updateEmailVerified(user.id);
      return {
        emailVerified: true,
        accessToken: this.authService.getToken(user)
      };
    } else {
      throw new BadRequestException('Invalid OTP');
    }
  }
}
