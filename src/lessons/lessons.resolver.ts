import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { LessonsService } from './lessons.service';
import { Lesson } from './entities/lesson.entity';
import { CreateLessonInput } from './dto/create-lesson.input';
import { UpdateLessonInput } from './dto/update-lesson.input';
import { CoursesService } from 'src/courses/courses.service';
import { AuthGuard } from 'src/users/guards/auth.guard';
import { UseGuards } from '@nestjs/common';
import { NotesService } from 'src/notes/notes.service';

@Resolver(() => Lesson)
@UseGuards(AuthGuard)
export class LessonsResolver {
  constructor(
    private readonly lessonsService: LessonsService,
    private readonly coursesService: CoursesService,
    private readonly noteService: NotesService
  ) {}

  @Mutation(() => Lesson)
  async createLesson(@Args('courseId', { type: () => Int }) courseId: number, @Args('createLessonInput') createLessonInput: CreateLessonInput) {
    const course = await this.coursesService.findOne(courseId);
    return this.lessonsService.create(course, createLessonInput);
  }

  @Query(() => [Lesson], { name: 'lessons' })
  async findAll(@Args('courseId', { type: () => Int }) courseId: number) {
    const course = await this.coursesService.findOne(courseId);
    return this.lessonsService.findAll(course);
  }

  @Query(() => Lesson, { name: 'lesson' })
  async findOne(@Args('id', { type: () => Int }) id: number) {
    return this.lessonsService.findOne(id);
  }

  @Mutation(() => Lesson)
  async updateLesson(@Args('updateLessonInput') updateLessonInput: UpdateLessonInput) {
    return this.lessonsService.update(updateLessonInput.id, updateLessonInput);
  }

  @Mutation(() => Lesson)
  async removeLesson(@Args('id', { type: () => Int }) id: number) {
    return this.lessonsService.remove(id);
  }

    @ResolveField()
    async notes(@Parent() lesson: Lesson){
      return this.noteService.findAll(lesson);
    }
}
