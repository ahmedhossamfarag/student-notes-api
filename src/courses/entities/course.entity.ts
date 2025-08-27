import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Lesson } from 'src/lessons/entities/lesson.entity';
import { User } from 'src/users/entities/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';

@ObjectType()
@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  @Field(type => Int)
  id: number;

  @Column()
  @Field()
  name: string;

  @Column()
  @Field()
  description: string

  @ManyToOne(type => User)
  @Field(type => User)
  user: User;

  @OneToMany(type => Lesson, lesson => lesson.course)
  @Field(type => [Lesson])
  lessons: Lesson[];
}
