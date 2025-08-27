import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { CoursesService } from './courses.service';
import { Course } from './entities/course.entity';
import { CreateCourseInput } from './dto/create-course.input';
import { UpdateCourseInput } from './dto/update-course.input';
import { AuthGuard } from 'src/users/guards/auth.guard';
import { UseGuards } from '@nestjs/common';
import { User } from 'src/users/decorators/user.decorator';
import { LessonsService } from '../lessons/lessons.service';
import { UsersService } from 'src/users/services/users.service';
import { AuthorizationService } from '../lib/auth/authorization.service';
import { Action } from 'src/lib/auth/action.enum';

@Resolver(() => Course)
@UseGuards(AuthGuard)
export class CoursesResolver {
  constructor(
    private readonly coursesService: CoursesService,
    private readonly lessonsService: LessonsService,
    private authorizationService: AuthorizationService,
    private usersService: UsersService,
  ) { }

  @Mutation(() => Course)
  async createCourse(@Args('createCourseInput') createCourseInput: CreateCourseInput, @User() { email }: { email: string }) {
    const user = await this.usersService.findOneByEmail(email);
    await this.authorizationService.authorize(user, Action.Create, Course);
    return await this.coursesService.create(user, createCourseInput);
  }

  @Query(() => [Course], { name: 'courses' })
  async findAll(@User() { email }: { email: string }) {
    const user = await this.usersService.findOneByEmail(email);
    return await this.coursesService.findAll(user);
  }

  @Query(() => Course, { name: 'course' })
  async findOne(@Args('id', { type: () => Int }) id: number, @User() { email }: { email: string }) {
    const course = await this.coursesService.findOne(id);
    await this.authorizationService.authorize(email, Action.Manage, course);
    return course;
  }

  @Mutation(() => Course)
  async updateCourse(@Args('updateCourseInput') updateCourseInput: UpdateCourseInput, @User() { email }: { email: string }) {
    let course = await this.coursesService.findOne(updateCourseInput.id);
    await this.authorizationService.authorize(email, Action.Update, course);
    return await this.coursesService.update(course, updateCourseInput);
  }

  @Mutation(() => Course)
  async removeCourse(@Args('id', { type: () => Int }) id: number, @User() { email }: { email: string }) {
    const course = await this.coursesService.findOne(id);
    await this.authorizationService.authorize(email, Action.Delete, course);
    return await this.coursesService.remove(course);
  }

  @ResolveField()
  async lessons(@Parent() course: Course, @User() { email }: { email: string }) {
    return this.lessonsService.findAll(course);
  }
}
