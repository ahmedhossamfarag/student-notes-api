import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { ProfilesService } from './profiles.service';
import { Profile } from './entities/profile.entity';
import { CreateProfileInput } from './dto/create-profile.input';
import { UpdateProfileInput } from './dto/update-profile.input';
import { AuthGuard } from 'src/users/guards/auth.guard';
import { UseGuards } from '@nestjs/common';
import { User } from 'src/users/decorators/user.decorator';

@Resolver(() => Profile)
@UseGuards(AuthGuard)
export class ProfilesResolver {
  constructor(private readonly profilesService: ProfilesService) {}

  @Mutation(() => Profile)
  createProfile(@Args('createProfileInput') createProfileInput: CreateProfileInput, @User() user: { email: string }) {
    return this.profilesService.create(user.email, createProfileInput);
  }

  @Query(() => Profile, { name: 'profile' })
  findOne(@User() user: { email: string }) {
    return this.profilesService.findOne(user.email);
  }

  @Mutation(() => Profile)
  updateProfile(@Args('updateProfileInput') updateProfileInput: UpdateProfileInput, @User() user: { email: string }) {
    return this.profilesService.update(user.email, updateProfileInput);
  }
}
