import { Injectable, NotFoundException } from '@nestjs/common';
import { BitacoraRepository } from './bitacora.repository';
import { CreateBitacoraDto }  from './dto/create-bitacora.dto';
import { Request }            from 'express';

@Injectable()
export class BitacoraService {
  constructor(private readonly bitacoraRepository: BitacoraRepository) {}

  async registrar(usuarioId: string, dto: CreateBitacoraDto) {
    return this.bitacoraRepository.create({ ...dto, usuarioId });
  }

  async registrarDesdeRequest(
    usuarioId:   string,
    descripcion: string,
    accion:      string,
    req?:        Request,
  ) {
    const ip = req
      ? (req.headers['x-forwarded-for'] as string)?.split(',')[0] || req.socket.remoteAddress
      : undefined;
    return this.bitacoraRepository.create({ usuarioId, descripcion, accion, ip });
  }

  async findAll(page = 1, limit = 20) {
    return this.bitacoraRepository.findAll(page, limit);
  }

  async findByUsuario(usuarioId: string, page = 1, limit = 20) {
    return this.bitacoraRepository.findByUsuario(usuarioId, page, limit);
  }

  async findById(id: string) {
    const entry = await this.bitacoraRepository.findById(id);
    if (!entry) throw new NotFoundException(`Registro de bitácora con id "${id}" no encontrado`);
    return entry;
  }
}
