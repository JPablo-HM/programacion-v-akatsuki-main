import { BitacoraService } from './bitacora.service';
import { CreateBitacoraDto } from './dto/create-bitacora.dto';
export declare class BitacoraController {
    private readonly bitacoraService;
    constructor(bitacoraService: BitacoraService);
    registrar(user: any, dto: CreateBitacoraDto): Promise<{
        descripcion: string;
        accion: string;
        ip: string | null;
        id: string;
        usuarioId: string;
        fecha: Date;
    }>;
    findAll(page?: number, limit?: number): Promise<{
        data: {
            descripcion: string;
            accion: string;
            ip: string | null;
            id: string;
            usuarioId: string;
            fecha: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
            hasNextPage: boolean;
        };
    }>;
    findByUsuario(usuarioId: string, page?: number, limit?: number): Promise<{
        data: {
            descripcion: string;
            accion: string;
            ip: string | null;
            id: string;
            usuarioId: string;
            fecha: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
            hasNextPage: boolean;
        };
    }>;
    findOne(id: string): Promise<{
        descripcion: string;
        accion: string;
        ip: string | null;
        id: string;
        usuarioId: string;
        fecha: Date;
    }>;
}
