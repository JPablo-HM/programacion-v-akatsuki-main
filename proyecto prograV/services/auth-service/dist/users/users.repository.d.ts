import { PrismaUsuariosService } from '../prisma/prisma-usuarios.service';
export declare class UsersRepository {
    private readonly prisma;
    constructor(prisma: PrismaUsuariosService);
    findById(id: string): Promise<{
        tipoUsuario: {
            id: number;
            nombre: string;
        };
        instituciones: ({
            institucion: {
                id: string;
                createdAt: Date;
                nombre: string;
                activo: boolean;
                updatedAt: Date;
                codigo: string;
            };
        } & {
            id: string;
            usuarioId: string;
            createdAt: Date;
            institucionId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        email: string;
        username: string;
        password: string;
        nombre: string;
        apellido: string;
        activo: boolean;
        tipoUsuarioId: number;
        updatedAt: Date;
    }>;
    findByEmailOrUsername(identifier: string): Promise<{
        tipoUsuario: {
            id: number;
            nombre: string;
        };
        instituciones: ({
            institucion: {
                id: string;
                createdAt: Date;
                nombre: string;
                activo: boolean;
                updatedAt: Date;
                codigo: string;
            };
        } & {
            id: string;
            usuarioId: string;
            createdAt: Date;
            institucionId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        email: string;
        username: string;
        password: string;
        nombre: string;
        apellido: string;
        activo: boolean;
        tipoUsuarioId: number;
        updatedAt: Date;
    }>;
}
