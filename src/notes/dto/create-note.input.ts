import { InputType, Int, Field } from '@nestjs/graphql';
import { Length } from 'class-validator';

@InputType()
export class CreateNoteInput {
    @Length(1, 255)
    content: string;
}
