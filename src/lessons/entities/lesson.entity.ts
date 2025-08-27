import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Course } from 'src/courses/entities/course.entity';
import { Note } from 'src/notes/entities/note.entity';
import { User } from 'src/users/entities/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';

@ObjectType()
@Entity()
export class Lesson {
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

  @ManyToOne(type => Course, course => course.lessons)
  @Field(type => Course)
  course: Course;

  @OneToMany(type => Note, note => note.lesson)
  @Field(type => [Note])
  notes: Note[];
}
