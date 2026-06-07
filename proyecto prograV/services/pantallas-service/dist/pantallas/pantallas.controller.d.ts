import { PantallasService } from './pantallas.service';
import { CreatePantallaDto } from './dto/create-pantalla.dto';
import { UpdatePantallaDto } from './dto/update-pantalla.dto';
export declare class PantallasController {
    private readonly pantallasService;
    constructor(pantallasService: PantallasService);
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
    findOne(id: string): Promise<{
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
