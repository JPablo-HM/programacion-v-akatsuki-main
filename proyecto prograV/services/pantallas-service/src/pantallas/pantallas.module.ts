import { Module } from '@nestjs/common';
import { PantallasController } from './pantallas.controller';
import { PantallasService }    from './pantallas.service';
import { PantallasRepository } from './pantallas.repository';
import { AuthModule }          from '../auth/auth.module';

@Module({
  imports:     [AuthModule],
  controllers: [PantallasController],
  providers:   [PantallasService, PantallasRepository],
})
export class PantallasModule {}
