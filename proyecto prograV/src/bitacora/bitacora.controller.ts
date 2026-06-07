import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';

import { BitacoraService }    from './bitacora.service';
import { CreateBitacoraDto }  from './dto/create-bitacora.dto';
import { JwtAuthGuard }       from '../auth/guards/jwt-auth.guard';
import { CurrentUser }        from '../common/decorators/current-user.decorator';
import { JwtPayload }         from '../shared/types/jwt-payload.type';

@UseGuards(JwtAuthGuard)
@Controller('bitacora')
export class BitacoraController {
  constructor(private readonly bitacoraService: BitacoraService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  registrar(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateBitacoraDto,
  ) {
    return this.bitacoraService.registrar(user.sub, dto);
  }

  @Get()
  findAll(
    @Query('page')  page  = 1,
    @Query('limit') limit = 20,
  ) {
    return this.bitacoraService.findAll(Number(page), Number(limit));
  }

  @Get('usuario/:usuarioId')
  findByUsuario(
    @Param('usuarioId', ParseUUIDPipe) usuarioId: string,
    @Query('page')  page  = 1,
    @Query('limit') limit = 20,
  ) {
    return this.bitacoraService.findByUsuario(usuarioId, Number(page), Number(limit));
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.bitacoraService.findById(id);
  }
}
