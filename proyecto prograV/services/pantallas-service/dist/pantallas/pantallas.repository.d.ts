import { PrismaService } from '../prisma/prisma.service';
import { CreatePantallaDto } from './dto/create-pantalla.dto';
import { UpdatePantallaDto } from './dto/update-pantalla.dto';
export declare class PantallasRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreatePantallaDto): Promise<{
        nombre: string;
        descripcion: string | null;
        ruta: string;
        id: string;
        activo: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        nombre: string;
        descripcion: string | null;
        ruta: string;
        id: string;
        activo: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findById(id: string): Promise<{
        nombre: string;
        descripcion: string | null;
        ruta: string;
        id: string;
        activo: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findByRuta(ruta: string): Promise<{
        nombre: string;
        descripcion: string | null;
        ruta: string;
        id: string;
        activo: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdatePantallaDto): Promise<{
        nombre: string;
        descripcion: string | null;
        ruta: string;
        id: string;
        activo: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        nombre: string;
        descripcion: string | null;
        ruta: string;
        id: string;
        activo: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
