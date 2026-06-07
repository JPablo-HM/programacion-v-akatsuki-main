import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      const message =
        info?.name === 'TokenExpiredError'
          ? 'El token ha expirado'
          : info?.name === 'JsonWebTokenError'
          ? 'Token inválido'
          : 'No autorizado';
      throw new UnauthorizedException(message);
    }
    return user;
  }
}
