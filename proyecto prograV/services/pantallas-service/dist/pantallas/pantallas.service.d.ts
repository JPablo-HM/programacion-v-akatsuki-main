import { PantallasRepository } from './pantallas.repository';
import { CreatePantallaDto } from './dto/create-pantalla.dto';
import { UpdatePantallaDto } from './dto/update-pantalla.dto';
export declare class PantallasService {
    private readonly pantallasRepository;
    constructor(pantallasRepository: PantallasRepository);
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
    update(id: string, dto: UpdatePantallaDto): Promise<{
        nombre: string;
        descripcion: string | null;
        ruta: string;
        id: string;
        activo: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<void>;
}
