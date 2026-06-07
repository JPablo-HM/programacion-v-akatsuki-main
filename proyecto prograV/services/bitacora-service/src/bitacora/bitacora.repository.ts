import { Injectable } from '@nestjs/common';
import { PrismaService }     from '../prisma/prisma.service';
import { CreateBitacoraDto } from './dto/create-bitacora.dto';

@Injectable()
export class BitacoraRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBitacoraDto) {
    return this.prisma.bitacora.create({
      data: {
        usuarioId:   dto.usuarioId!,
        descripcion: dto.descripcion,
        accion:      dto.accion,
        ip:          dto.ip,
      },
    });
  }

  async findAll(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.bitacora.findMany({
        skip,
        take:    limit,
        orderBy: { fecha: 'desc' },
      }),
      this.prisma.bitacora.count(),
    ]);
    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages:  Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
      },
    };
  }

  async findByUsuario(usuarioId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.bitacora.findMany({
        where:   { usuarioId },
        skip,
        take:    limit,
        orderBy: { fecha: 'desc' },
      }),
      this.prisma.bitacora.count({ where: { usuarioId } }),
    ]);
    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages:  Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string) {
    return this.prisma.bitacora.findUnique({ where: { id } });
  }
}
