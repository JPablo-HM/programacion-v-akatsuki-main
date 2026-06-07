import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '../../generated/auth-client';

// Cliente Prisma para db_auth — gestiona refresh_tokens
@Injectable()
export class PrismaAuthService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaAuthService.name);

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Conexión a db_auth establecida');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('Conexión a db_auth cerrada');
  }
}
