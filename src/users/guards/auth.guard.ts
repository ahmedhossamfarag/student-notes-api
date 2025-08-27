import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { AuthService } from '../services/auth.service';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService) { }


  async canActivate(
    context: ExecutionContext,
  ) {
    const ctx = GqlExecutionContext.create(context);
    const request: Request = ctx.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    if (!token) {
      throw new UnauthorizedException();
    }
    try {
      const payload = await this.authService.virifyToken(token);
      request['user'] = payload;
      ctx.getContext().user = payload;
    } catch {
      throw new UnauthorizedException();
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
