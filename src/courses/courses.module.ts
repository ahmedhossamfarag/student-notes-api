import { Module } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CoursesResolver } from './courses.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { LessonsModule } from 'src/lessons/lessons.module';
import { LessonsService } from 'src/lessons/lessons.service';
import { Lesson } from 'src/lessons/entities/lesson.entity';
import { UsersModule } from 'src/users/users.module';
import { CaslModule } from 'src/lib/auth/casl.module';

@Module({
  imports: [TypeOrmModule.forFeature([Course, Lesson]), UsersModule, CaslModule],
  providers: [CoursesResolver, CoursesService, LessonsService],
  exports: [CoursesService],
})
export class CoursesModule {}
