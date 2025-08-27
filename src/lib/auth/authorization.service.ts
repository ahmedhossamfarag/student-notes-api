import { Injectable, UnauthorizedException } from "@nestjs/common";
import { CaslAbilityFactory } from "./casl-ability.factory";
import { UsersService } from "src/users/services/users.service";
import { Action } from "./action.enum";
import { Subject } from "@casl/ability";
import { User } from "src/users/entities/user.entity";

@Injectable()
export class AuthorizationService {
    constructor(
        private caslAbilityFactory: CaslAbilityFactory,
        private usersService: UsersService
    ) {}

    async authorize(user: string | User, action: Action, resource: Subject) {
        if (typeof user === 'string') {
            user = await this.usersService.findOneByEmail(user);
        }
        const ability = this.caslAbilityFactory.createForUser(user);
        if (ability.cannot(action, resource)) {
            throw new UnauthorizedException();
        }
    }
}