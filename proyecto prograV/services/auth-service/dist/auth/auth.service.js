"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const uuid_1 = require("uuid");
const refresh_token_repository_1 = require("./repositories/refresh-token.repository");
const users_repository_1 = require("../users/users.repository");
const bcrypt_util_1 = require("../shared/utils/bcrypt.util");
const date_util_1 = require("../shared/utils/date.util");
let AuthService = class AuthService {
    constructor(jwtService, configService, usersRepository, refreshTokenRepository) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.usersRepository = usersRepository;
        this.refreshTokenRepository = refreshTokenRepository;
    }
    async login(usuario, password, tipousuario) {
        if (!usuario || usuario.trim() === '')
            throw new common_1.UnauthorizedException('Usuario y/o contraseña incorrectos');
        if (!password || password.trim() === '')
            throw new common_1.UnauthorizedException('Usuario y/o contraseña incorrectos');
        if (!tipousuario || tipousuario.trim() === '')
            throw new common_1.UnauthorizedException('Usuario y/o contraseña incorrectos');
        const usuarioNorm = usuario.trim();
        const tipousuarioNorm = tipousuario.trim().toUpperCase();
        const user = await this.usersRepository.findByEmailOrUsername(usuarioNorm);
        if (!user || !user.activo)
            throw new common_1.UnauthorizedException('Usuario y/o contraseña incorrectos');
        if (user.tipoUsuario.nombre !== tipousuarioNorm)
            throw new common_1.UnauthorizedException('Usuario y/o contraseña incorrectos');
        if (!await (0, bcrypt_util_1.comparePassword)(password, user.password))
            throw new common_1.UnauthorizedException('Usuario y/o contraseña incorrectos');
        const institutions = user.instituciones.map((ui) => ({
            id: ui.institucion.id,
            nombre: ui.institucion.nombre,
            codigo: ui.institucion.codigo,
        }));
        const payload = {
            sub: user.id,
            email: user.email,
            username: user.username,
            tipoUsuario: user.tipoUsuario.nombre,
            instituciones: institutions.map((i) => i.id),
        };
        const accessToken = this.signAccessToken(payload);
        const refreshToken = await this.createRefreshToken(user.id);
        const expiresIn = this.configService.get('jwt.expiresIn', '5m');
        return {
            expires_in: (0, date_util_1.parseExpiresInToSeconds)(expiresIn),
            access_token: accessToken,
            refresh_token: refreshToken,
            usuarioID: user.id,
            institutions,
        };
    }
    async refresh(dto) {
        const { refresh_token } = dto;
        const storedToken = await this.refreshTokenRepository.findByToken(refresh_token);
        if (!storedToken)
            throw new common_1.UnauthorizedException('No autorizado');
        if (storedToken.revocado)
            throw new common_1.UnauthorizedException('No autorizado');
        if (storedToken.expiresAt < new Date())
            throw new common_1.UnauthorizedException('No autorizado');
        const user = await this.usersRepository.findById(storedToken.usuarioId);
        if (!user || !user.activo)
            throw new common_1.UnauthorizedException('No autorizado');
        const payload = {
            sub: user.id,
            email: user.email,
            username: user.username,
            tipoUsuario: user.tipoUsuario.nombre,
            instituciones: user.instituciones.map((ui) => ui.institucion.id),
        };
        await this.refreshTokenRepository.revokeByToken(refresh_token);
        const accessToken = this.signAccessToken(payload);
        const newRefresh = await this.createRefreshToken(user.id);
        const expiresIn = this.configService.get('jwt.expiresIn', '5m');
        return {
            expires_in: (0, date_util_1.parseExpiresInToSeconds)(expiresIn),
            access_token: accessToken,
            refresh_token: newRefresh,
        };
    }
    validateToken(user) {
        return !!user?.sub;
    }
    signAccessToken(payload) {
        const expiresIn = this.configService.get('jwt.expiresIn', '5m');
        return this.jwtService.sign(payload, { expiresIn });
    }
    async createRefreshToken(usuarioId) {
        const token = (0, uuid_1.v4)();
        const refreshExpires = this.configService.get('jwt.refreshExpiresIn', '7d');
        const expiresAt = (0, date_util_1.expiresInToDate)(refreshExpires);
        await this.refreshTokenRepository.create({ token, usuarioId, expiresAt });
        return token;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        users_repository_1.UsersRepository,
        refresh_token_repository_1.RefreshTokenRepository])
], AuthService);
//# sourceMappingURL=auth.service.js.map