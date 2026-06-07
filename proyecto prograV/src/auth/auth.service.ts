import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService }    from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { v4 as uuidv4 } from 'uuid';

import { RefreshTokenDto }                     from './dto/refresh-token.dto';
import { AuthResponseDto, RefreshResponseDto } from './dto/auth-response.dto';
import { RefreshTokenRepository }              from './repositories/refresh-token.repository';
import { UsersRepository }                     from '../users/users.repository';
import { JwtPayload }                          from '../shared/types/jwt-payload.type';
import { comparePassword }                     from '../shared/utils/bcrypt.util';
import { parseExpiresInToSeconds, expiresInToDate } from '../shared/utils/date.util';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService:             JwtService,
    private readonly configService:          ConfigService,
    private readonly usersRepository:        UsersRepository,
    private readonly refreshTokenRepository: RefreshTokenRepository,
  ) {}

  // POST /login
  async login(
    usuario:     string,
    password:    string,
    tipousuario: string,
  ): Promise<AuthResponseDto> {

    // Validar que ningún campo sea nulo, vacío o solo espacios en blanco
    if (!usuario || usuario.trim() === '') {
      throw new UnauthorizedException('Usuario y/o contraseña incorrectos');
    }
    if (!password || password.trim() === '') {
      throw new UnauthorizedException('Usuario y/o contraseña incorrectos');
    }
    if (!tipousuario || tipousuario.trim() === '') {
      throw new UnauthorizedException('Usuario y/o contraseña incorrectos');
    }

    // Normalizar valores: trim en usuario, trim + uppercase en tipousuario
    const usuarioNorm     = usuario.trim();
    const tipousuarioNorm = tipousuario.trim().toUpperCase();

    const user = await this.usersRepository.findByEmailOrUsername(usuarioNorm);

    if (!user || !user.activo) {
      throw new UnauthorizedException('Usuario y/o contraseña incorrectos');
    }

    if (user.tipoUsuario.nombre !== tipousuarioNorm) {
      throw new UnauthorizedException('Usuario y/o contraseña incorrectos');
    }

    const passwordValid = await comparePassword(password, user.password);
    if (!passwordValid) {
      throw new UnauthorizedException('Usuario y/o contraseña incorrectos');
    }

    const institutions = user.instituciones.map((ui) => ({
      id:     ui.institucion.id,
      nombre: ui.institucion.nombre,
      codigo: ui.institucion.codigo,
    }));

    const payload: JwtPayload = {
      sub:           user.id,
      email:         user.email,
      username:      user.username,
      tipoUsuario:   user.tipoUsuario.nombre,
      instituciones: institutions.map((i) => i.id),
    };

    const accessToken  = this.signAccessToken(payload);
    const refreshToken = await this.createRefreshToken(user.id);
    const expiresIn    = this.configService.get<string>('jwt.expiresIn', '5m');

    return {
      expires_in:    parseExpiresInToSeconds(expiresIn),
      access_token:  accessToken,
      refresh_token: refreshToken,
      usuarioID:     user.id,
      institutions,
    };
  }

  // POST /refresh
  async refresh(dto: RefreshTokenDto): Promise<RefreshResponseDto> {
    const { refresh_token } = dto;

    const storedToken = await this.refreshTokenRepository.findByToken(refresh_token);

    if (!storedToken) {
      throw new UnauthorizedException('No autorizado');
    }

    if (storedToken.revocado) {
      throw new UnauthorizedException('No autorizado');
    }

    if (storedToken.expiresAt < new Date()) {
      throw new UnauthorizedException('No autorizado');
    }

    const user = await this.usersRepository.findById(storedToken.usuarioId);

    if (!user || !user.activo) {
      throw new UnauthorizedException('No autorizado');
    }

    const payload: JwtPayload = {
      sub:           user.id,
      email:         user.email,
      username:      user.username,
      tipoUsuario:   user.tipoUsuario.nombre,
      instituciones: user.instituciones.map((ui) => ui.institucion.id),
    };

    // Revocar el token anterior antes de emitir uno nuevo (rotación segura)
    await this.refreshTokenRepository.revokeByToken(refresh_token);

    const accessToken = this.signAccessToken(payload);
    const newRefresh  = await this.createRefreshToken(user.id);
    const expiresIn   = this.configService.get<string>('jwt.expiresIn', '5m');

    return {
      expires_in:    parseExpiresInToSeconds(expiresIn),
      access_token:  accessToken,
      refresh_token: newRefresh,
    };
  }

  // GET /validate
  validateToken(user: JwtPayload): boolean {
    return !!user?.sub;
  }

  // ── Helpers privados ─────────────────────────────────────────

  private signAccessToken(payload: JwtPayload): string {
    const expiresIn = this.configService.get<string>('jwt.expiresIn', '5m');
    return this.jwtService.sign(payload, { expiresIn });
  }

  private async createRefreshToken(usuarioId: string): Promise<string> {
    const token          = uuidv4();
    const refreshExpires = this.configService.get<string>('jwt.refreshExpiresIn', '7d');
    const expiresAt      = expiresInToDate(refreshExpires);

    await this.refreshTokenRepository.create({ token, usuarioId, expiresAt });
    return token;
  }
}
