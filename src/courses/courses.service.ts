import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseInput } from './dto/create-course.input';
import { UpdateCourseInput } from './dto/update-course.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { UsersService } from 'src/users/services/users.service';

@Injectable()
export class CoursesService {

  constructor(
    @InjectRepository(Course) private courseRepository: Repository<Course>,
    private usersService: UsersService
  ) {}

  async create(userEmail: string, createCourseInput: CreateCourseInput) {
    const user = await this.usersService.findOneByEmail(userEmail);
    return await this.courseRepository.save({...createCourseInput, user});
  }

  async findAll(userEmail: string) {
    const user = await this.usersService.findOneByEmail(userEmail);
    return await this.courseRepository.find({where: {user}});
  }

  async findOne(id: number) {
    const course = await this.courseRepository.findOneBy({id});
    if (!course) {
      throw new NotFoundException('Course not found');
    }
    return course;
  }

  async update(id: number, updateCourseInput: UpdateCourseInput) {
    const course = await this.findOne(id);
    Object.assign(course, updateCourseInput);
    await this.courseRepository.save(course);
    return course;
  }

  async remove(id: number) {
    const course = await this.findOne(id);
    await this.courseRepository.delete(id);
    return course;
  }
}
