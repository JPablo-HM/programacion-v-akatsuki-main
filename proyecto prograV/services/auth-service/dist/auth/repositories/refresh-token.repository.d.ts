import { PrismaAuthService } from '../../prisma/prisma-auth.service';
export declare class RefreshTokenRepository {
    private readonly prisma;
    constructor(prisma: PrismaAuthService);
    create(data: {
        token: string;
        usuarioId: string;
        expiresAt: Date;
    }): Promise<{
        id: string;
        token: string;
        usuarioId: string;
        expiresAt: Date;
        revocado: boolean;
        createdAt: Date;
    }>;
    findByToken(token: string): Promise<{
        id: string;
        token: string;
        usuarioId: string;
        expiresAt: Date;
        revocado: boolean;
        createdAt: Date;
    }>;
    revokeByToken(token: string): Promise<{
        id: string;
        token: string;
        usuarioId: string;
        expiresAt: Date;
        revocado: boolean;
        createdAt: Date;
    }>;
}
