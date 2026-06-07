import { PrismaService } from '../prisma/prisma.service';
import { CreateBitacoraDto } from './dto/create-bitacora.dto';
export declare class BitacoraRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateBitacoraDto): Promise<{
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
    findById(id: string): Promise<{
        descripcion: string;
        accion: string;
        ip: string | null;
        id: string;
        usuarioId: string;
        fecha: Date;
    }>;
}
