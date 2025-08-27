import { InputType, ObjectType } from "@nestjs/graphql";
import { IsEmail, IsString, MinLength } from "class-validator";

@InputType()
export class VerifyOTPInput {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(1)
    otp: string;
}