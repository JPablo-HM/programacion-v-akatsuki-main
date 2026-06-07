import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePantallaDto } from './dto/create-pantalla.dto';
import { UpdatePantallaDto } from './dto/update-pantalla.dto';

@Injectable()
export class PantallasRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePantallaDto) {
    return this.prisma.pantalla.create({ data: dto });
  }

  async findAll() {
    return this.prisma.pantalla.findMany({ orderBy: { nombre: 'asc' } });
  }

  async findById(id: string) {
    return this.prisma.pantalla.findUnique({ where: { id } });
  }

  async findByRuta(ruta: string) {
    return this.prisma.pantalla.findUnique({ where: { ruta } });
  }

  async update(id: string, dto: UpdatePantallaDto) {
    return this.prisma.pantalla.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    return this.prisma.pantalla.delete({ where: { id } });
  }
}
