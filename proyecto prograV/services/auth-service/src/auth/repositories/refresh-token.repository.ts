import { Injectable } from '@nestjs/common';
import { PrismaAuthService } from '../../prisma/prisma-auth.service';

@Injectable()
export class RefreshTokenRepository {
  constructor(private readonly prisma: PrismaAuthService) {}

  async create(data: { token: string; usuarioId: string; expiresAt: Date }) {
    return this.prisma.refreshToken.create({ data });
  }

  async findByToken(token: string) {
    return this.prisma.refreshToken.findUnique({ where: { token } });
  }

  async revokeByToken(token: string) {
    return this.prisma.refreshToken.update({
      where: { token },
      data:  { revocado: true },
    });
  }
}
