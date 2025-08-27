import { InputType, Int, Field } from '@nestjs/graphql';
import { IsInt, Length, Max, Min } from 'class-validator';

@InputType()
export class CreateProfileInput {
  @Length(1, 255)
  fullname: string;

  @Length(1, 255)
  school: string;


  @IsInt()
  @Min(1)
  @Max(10)
  @Field(() => Int)
  acadamicYear: number;
}
