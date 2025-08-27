import { InputType } from '@nestjs/graphql';
import { Length } from 'class-validator';

@InputType()
export class CreateCourseInput {
  @Length(1, 255)
  name: string;

  @Length(1, 255)
  description: string
}
