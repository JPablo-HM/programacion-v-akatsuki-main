import { Module } from '@nestjs/common';
import { BitacoraController } from './bitacora.controller';
import { BitacoraService }    from './bitacora.service';
import { BitacoraRepository } from './bitacora.repository';
import { AuthModule }         from '../auth/auth.module';

@Module({
  imports:     [AuthModule],
  controllers: [BitacoraController],
  providers:   [BitacoraService, BitacoraRepository],
})
export class BitacoraModule {}
