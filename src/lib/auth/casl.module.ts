import { Module } from '@nestjs/common';
import { CaslAbilityFactory } from './casl-ability.factory';
import { AuthorizationService } from './authorization.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [],
  providers: [CaslAbilityFactory, AuthorizationService],
  exports: [CaslAbilityFactory, AuthorizationService]
})
export class CaslModule {}
