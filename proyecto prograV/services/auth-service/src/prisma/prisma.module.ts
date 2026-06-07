import { Global, Module } from '@nestjs/common';
import { PrismaAuthService }     from './prisma-auth.service';
import { PrismaUsuariosService } from './prisma-usuarios.service';

@Global()
@Module({
  providers: [PrismaAuthService, PrismaUsuariosService],
  exports:   [PrismaAuthService, PrismaUsuariosService],
})
export class PrismaModule {}
