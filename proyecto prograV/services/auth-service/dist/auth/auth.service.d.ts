import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { AuthResponseDto, RefreshResponseDto } from './dto/auth-response.dto';
import { RefreshTokenRepository } from './repositories/refresh-token.repository';
import { UsersRepository } from '../users/users.repository';
import { JwtPayload } from '../shared/types/jwt-payload.type';
export declare class AuthService {
    private readonly jwtService;
    private readonly configService;
    private readonly usersRepository;
    private readonly refreshTokenRepository;
    constructor(jwtService: JwtService, configService: ConfigService, usersRepository: UsersRepository, refreshTokenRepository: RefreshTokenRepository);
    login(usuario: string, password: string, tipousuario: string): Promise<AuthResponseDto>;
    refresh(dto: RefreshTokenDto): Promise<RefreshResponseDto>;
    validateToken(user: JwtPayload): boolean;
    private signAccessToken;
    private createRefreshToken;
}
