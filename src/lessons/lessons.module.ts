import { Module } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { LessonsResolver } from './lessons.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lesson } from './entities/lesson.entity';
import { CoursesModule } from 'src/courses/courses.module';
import { NotesModule } from 'src/notes/notes.module';
import { Note } from 'src/notes/entities/note.entity';
import { NotesService } from 'src/notes/notes.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([Lesson, Note]), CoursesModule, UsersModule],
  providers: [LessonsResolver, LessonsService, NotesService],
  exports: [LessonsService],
})
export class LessonsModule {}
