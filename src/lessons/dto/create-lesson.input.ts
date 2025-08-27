import { InputType, Int, Field } from '@nestjs/graphql';
import { Length } from 'class-validator';

@InputType()
export class CreateLessonInput {
  @Length(1, 255)
  name: string;

  @Length(1, 255)
  description: string
}
