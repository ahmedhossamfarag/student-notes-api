import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
@Injectable()
export class MailingService {
  constructor(private readonly mailerService: MailerService) {}

  async sendVerificationEmail(email: string, otp: string) {
    this
      .mailerService
      .sendMail({
        to: email,
        from: 'noreply@nestjs.com',
        subject: 'Verify your email address',
        template: 'otp',
        context: {
          email: email,
          otp: otp,
        },
      })
  }
}
