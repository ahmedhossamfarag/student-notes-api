import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseInput } from './dto/create-course.input';
import { UpdateCourseInput } from './dto/update-course.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class CoursesService {

  constructor(
    @InjectRepository(Course) private courseRepository: Repository<Course>,
  ) {}

  async create(user: User, createCourseInput: CreateCourseInput) {
    return await this.courseRepository.save({...createCourseInput, user});
  }

  async findAll(user: User) {
    return await this.courseRepository.find({where: {user}});
  }

  async findOne(id: number) {
    const course = await this.courseRepository.findOneBy({id});
    if (!course) {
      throw new NotFoundException('Course not found');
    }
    return course;
  }

  async update(course: Course, updateCourseInput: UpdateCourseInput) {
    Object.assign(course, updateCourseInput);
    await this.courseRepository.save(course);
    return course;
  }

  async remove(course: Course) {
    await this.courseRepository.delete(course.id);
    return course;
  }
}
