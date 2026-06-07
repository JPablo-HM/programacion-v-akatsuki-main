import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '../../generated/usuarios-client';

// Cliente Prisma para db_usuarios — solo lectura para validar credenciales en login
@Injectable()
export class PrismaUsuariosService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaUsuariosService.name);

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Conexión a db_usuarios establecida (solo lectura)');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('Conexión a db_usuarios cerrada');
  }
}
