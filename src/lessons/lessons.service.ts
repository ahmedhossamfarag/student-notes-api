import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonInput } from './dto/create-lesson.input';
import { UpdateLessonInput } from './dto/update-lesson.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Lesson } from './entities/lesson.entity';
import { Repository } from 'typeorm';
import { Course } from 'src/courses/entities/course.entity';

@Injectable()
export class LessonsService {
  constructor(@InjectRepository(Lesson) private lessonRepository: Repository<Lesson>) {}
  async create(course: Course, createLessonInput: CreateLessonInput) {
    return this.lessonRepository.save({ ...createLessonInput, course });
  }

  async findAll(course: Course) {
    return await this.lessonRepository.findBy({ course });
  }

  async findOne(id: number) {
    const lesson = await this.lessonRepository.findOneBy({ id });
    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }
    return lesson;
  }

  async update(id: number, updateLessonInput: UpdateLessonInput) {
    const lesson = await this.findOne(id);
    Object.assign(lesson, updateLessonInput);
    await this.lessonRepository.save(lesson);
    return lesson;
  }

  async remove(id: number) {
    const lesson = await this.findOne(id);
    await this.lessonRepository.delete(id);
    return lesson;
  }
}
