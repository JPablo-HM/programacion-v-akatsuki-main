import { Injectable } from '@nestjs/common';
import { PrismaUsuariosService } from '../prisma/prisma-usuarios.service';

const USER_WITH_RELATIONS = {
  tipoUsuario:   true,
  instituciones: { include: { institucion: true } },
} as const;

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaUsuariosService) {}

  async findById(id: string) {
    return this.prisma.usuario.findUnique({
      where:   { id },
      include: USER_WITH_RELATIONS,
    });
  }

  async findByEmailOrUsername(identifier: string) {
    return this.prisma.usuario.findFirst({
      where: {
        OR: [
          { email:    identifier },
          { username: identifier },
        ],
      },
      include: USER_WITH_RELATIONS,
    });
  }
}
