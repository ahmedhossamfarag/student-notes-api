import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Lesson } from 'src/lessons/entities/lesson.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';

@ObjectType()
@Entity()
export class Note {
  @PrimaryGeneratedColumn()
  @Field(type => Int)
  id: number;

  @Column()
  @Field()
  content: string;

  @ManyToOne(type => Lesson, lesson => lesson.notes)
  @Field(type => Lesson)
  lesson: Lesson
}
