import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNoteInput } from './dto/create-note.input';
import { UpdateNoteInput } from './dto/update-note.input';
import { Lesson } from 'src/lessons/entities/lesson.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Note } from './entities/note.entity';
import { Repository } from 'typeorm';

@Injectable()
export class NotesService {
  constructor(@InjectRepository(Note) private noteRepository: Repository<Note>) { }

  async create(lesson: Lesson, createNoteInput: CreateNoteInput) {
    return await this.noteRepository.save({
      ...createNoteInput,
      lesson,
    });
  }

  async findAll(lesson: Lesson) {
    return await this.noteRepository.findBy({ lesson });
  }

  async findOne(id: number) {
    const note = await this.noteRepository.findOneBy({ id });
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    return note;
  }

  async update(id: number, updateNoteInput: UpdateNoteInput) {
    const note = await this.findOne(id);
    Object.assign(note, updateNoteInput);
    await this.noteRepository.save(note);
    return note;
  }

  async remove(id: number) {
    const note = await this.findOne(id);
    await this.noteRepository.delete(id);
    return note;
  }
}
