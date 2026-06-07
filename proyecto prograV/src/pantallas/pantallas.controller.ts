import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';

import { PantallasService }   from './pantallas.service';
import { CreatePantallaDto }  from './dto/create-pantalla.dto';
import { UpdatePantallaDto }  from './dto/update-pantalla.dto';
import { JwtAuthGuard }       from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('pantallas')
export class PantallasController {
  constructor(private readonly pantallasService: PantallasService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreatePantallaDto) {
    return this.pantallasService.create(dto);
  }

  @Get()
  findAll() {
    return this.pantallasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pantallasService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePantallaDto) {
    return this.pantallasService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.pantallasService.remove(id);
  }
}
