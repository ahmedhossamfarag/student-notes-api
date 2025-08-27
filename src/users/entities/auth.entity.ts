import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class Auth {
    @Field({ defaultValue: false })
    emailVerified: boolean = false;

    @Field({ nullable: true })
    accessToken: string | null = null;
}