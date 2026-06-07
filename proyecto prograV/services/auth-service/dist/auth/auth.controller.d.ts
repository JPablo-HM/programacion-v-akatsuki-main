import { AuthService } from './auth.service';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { AuthResponseDto, RefreshResponseDto } from './dto/auth-response.dto';
import { JwtPayload } from '../shared/types/jwt-payload.type';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(usuario: string, password: string, tipousuario: string): Promise<AuthResponseDto>;
    refresh(dto: RefreshTokenDto): Promise<RefreshResponseDto>;
    validate(user: JwtPayload): boolean;
}
