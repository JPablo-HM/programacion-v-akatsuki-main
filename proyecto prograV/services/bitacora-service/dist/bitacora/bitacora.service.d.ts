import { BitacoraRepository } from './bitacora.repository';
import { CreateBitacoraDto } from './dto/create-bitacora.dto';
import { Request } from 'express';
export declare class BitacoraService {
    private readonly bitacoraRepository;
    constructor(bitacoraRepository: BitacoraRepository);
    registrar(usuarioId: string, dto: CreateBitacoraDto): Promise<{
        descripcion: string;
        accion: string;
        ip: string | null;
        id: string;
        usuarioId: string;
        fecha: Date;
    }>;
    registrarDesdeRequest(usuarioId: string, descripcion: string, accion: string, req?: Request): Promise<{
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
