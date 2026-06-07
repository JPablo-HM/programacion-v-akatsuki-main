import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PantallasRepository } from './pantallas.repository';
import { CreatePantallaDto }   from './dto/create-pantalla.dto';
import { UpdatePantallaDto }   from './dto/update-pantalla.dto';

@Injectable()
export class PantallasService {
  constructor(private readonly pantallasRepository: PantallasRepository) {}

  async create(dto: CreatePantallaDto) {
    const existing = await this.pantallasRepository.findByRuta(dto.ruta);
    if (existing) throw new ConflictException(`Ya existe una pantalla con la ruta "${dto.ruta}"`);
    return this.pantallasRepository.create(dto);
  }

  async findAll() {
    return this.pantallasRepository.findAll();
  }

  async findById(id: string) {
    const pantalla = await this.pantallasRepository.findById(id);
    if (!pantalla) throw new NotFoundException(`Pantalla con id "${id}" no encontrada`);
    return pantalla;
  }

  async update(id: string, dto: UpdatePantallaDto) {
    await this.findById(id);
    if (dto.ruta) {
      const existing = await this.pantallasRepository.findByRuta(dto.ruta);
      if (existing && existing.id !== id) throw new ConflictException(`Ya existe una pantalla con la ruta "${dto.ruta}"`);
    }
    return this.pantallasRepository.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    await this.findById(id);
    await this.pantallasRepository.remove(id);
  }
}
