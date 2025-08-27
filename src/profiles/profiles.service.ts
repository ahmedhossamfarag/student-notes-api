import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileInput } from './dto/create-profile.input';
import { UpdateProfileInput } from './dto/update-profile.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './entities/profile.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/services/users.service';

@Injectable()
export class ProfilesService {

  constructor(
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
    private userServise: UsersService,
  ) {

  }

  async create(email: string, createProfileInput: CreateProfileInput) {
    const user = await this.userServise.findOneByEmail(email);
    const profile = new Profile();
    profile.user = user;
    profile.acadamicYear = createProfileInput.acadamicYear;
    profile.fullname = createProfileInput.fullname;
    profile.school = createProfileInput.school;
    return this.profileRepository.save(profile);
  }

  async findOne(email: string) {
    const user = await this.userServise.findOneByEmail(email);
    const profile = await this.profileRepository.findOne({ where: { user } });
    if (!profile) {
      throw new NotFoundException('Profile not found');
    }
    return profile;
  }

  async update(email: string, updateProfileInput: UpdateProfileInput) {
    const user = await this.userServise.findOneByEmail(email);
    const profile = await this.profileRepository.findOne({ where: { user } });
    if (!profile) {
      throw new NotFoundException('Profile not found');
    }
    this.profileRepository.merge(profile, {
      school: updateProfileInput.school,
      fullname: updateProfileInput.fullname,
      acadamicYear: updateProfileInput.acadamicYear
    });
    await this.profileRepository.save(profile);
    return profile;
  }
}
