import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { NotesService } from './notes.service';
import { Note } from './entities/note.entity';
import { CreateNoteInput } from './dto/create-note.input';
import { UpdateNoteInput } from './dto/update-note.input';
import { AuthGuard } from 'src/users/guards/auth.guard';
import { UseGuards } from '@nestjs/common';
import { LessonsService } from 'src/lessons/lessons.service';

@Resolver(() => Note)
@UseGuards(AuthGuard)
export class NotesResolver {
  constructor(
    private readonly notesService: NotesService,
    private readonly lessonService: LessonsService,
  ) {}

  @Mutation(() => Note)
  async createNote(@Args('lessonId', { type: () => Int }) lessonId: number, @Args('createNoteInput') createNoteInput: CreateNoteInput) {
    const lesson = await this.lessonService.findOne(lessonId);
    return this.notesService.create(lesson, createNoteInput);
  }

  @Query(() => [Note], { name: 'notes' })
  async findAll(@Args('lessonId', { type: () => Int }) lessonId: number) {
    const lesson = await this.lessonService.findOne(lessonId);
    return this.notesService.findAll(lesson);
  }

  @Query(() => Note, { name: 'note' })
  async findOne(@Args('id', { type: () => Int }) id: number) {
    return this.notesService.findOne(id);
  }

  @Mutation(() => Note)
  async updateNote(@Args('updateNoteInput') updateNoteInput: UpdateNoteInput) {
    return this.notesService.update(updateNoteInput.id, updateNoteInput);
  }

  @Mutation(() => Note)
  async removeNote(@Args('id', { type: () => Int }) id: number) {
    return this.notesService.remove(id);
  }
}
