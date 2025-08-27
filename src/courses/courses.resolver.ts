import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { CoursesService } from './courses.service';
import { Course } from './entities/course.entity';
import { CreateCourseInput } from './dto/create-course.input';
import { UpdateCourseInput } from './dto/update-course.input';
import { AuthGuard } from 'src/users/guards/auth.guard';
import { UseGuards } from '@nestjs/common';
import { User } from 'src/users/decorators/user.decorator';
import { LessonsService } from '../lessons/lessons.service';

@Resolver(() => Course)
@UseGuards(AuthGuard)
export class CoursesResolver {
  constructor(
    private readonly coursesService: CoursesService,
    private readonly lessonsService: LessonsService
  ) { }

  @Mutation(() => Course)
  async createCourse(@Args('createCourseInput') createCourseInput: CreateCourseInput, @User() user: { email: string }) {
    return await this.coursesService.create(user.email, createCourseInput);
  }

  @Query(() => [Course], { name: 'courses' })
  async findAll(@User() user: { email: string }) {
    return await this.coursesService.findAll(user.email);
  }

  @Query(() => Course, { name: 'course' })
  async findOne(@Args('id', { type: () => Int }) id: number) {
    return await this.coursesService.findOne(id);
  }

  @Mutation(() => Course)
  async updateCourse(@Args('updateCourseInput') updateCourseInput: UpdateCourseInput) {
    const course = await this.coursesService.update(updateCourseInput.id, updateCourseInput);
    return course;
  }

  @Mutation(() => Course)
  async removeCourse(@Args('id', { type: () => Int }) id: number) {
    return await this.coursesService.remove(id);
  }

  @ResolveField()
  async lessons(@Parent() course: Course) {
    return this.lessonsService.findAll(course);
  }
}
