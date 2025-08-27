import { AbilityBuilder, createMongoAbility, ExtractSubjectType, InferSubjects } from "@casl/ability";
import { Injectable } from "@nestjs/common";
import { Course } from "src/courses/entities/course.entity";
import { User } from "src/users/entities/user.entity";
import { Action } from "./action.enum";

type Subjects = InferSubjects<typeof Course | typeof User> | 'all';

@Injectable()
export class CaslAbilityFactory {
    createForUser(user: User) {
        const { can, cannot, build } = new AbilityBuilder(createMongoAbility);
        can(Action.Manage, Course, { userId: user.id });

        return build({
            detectSubjectType: (item) =>
                item.constructor as ExtractSubjectType<Subjects>,
        });
    }
}
