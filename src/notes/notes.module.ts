import { Module } from '@nestjs/common';
import { NotesService } from './notes.service';
import { NotesResolver } from './notes.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Note } from './entities/note.entity';
import { LessonsModule } from 'src/lessons/lessons.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([Note]), LessonsModule, UsersModule],
  providers: [NotesResolver, NotesService],
})
export class NotesModule {}
