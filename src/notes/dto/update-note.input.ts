import { IsInt, Min } from 'class-validator';
import { CreateNoteInput } from './create-note.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateNoteInput extends PartialType(CreateNoteInput) {
  @Field(() => Int)
  @IsInt()
  @Min(1)
  id: number;
}
