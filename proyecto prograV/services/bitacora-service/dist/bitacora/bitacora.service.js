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
exports.BitacoraService = void 0;
const common_1 = require("@nestjs/common");
const bitacora_repository_1 = require("./bitacora.repository");
let BitacoraService = class BitacoraService {
    constructor(bitacoraRepository) {
        this.bitacoraRepository = bitacoraRepository;
    }
    async registrar(usuarioId, dto) {
        return this.bitacoraRepository.create({ ...dto, usuarioId });
    }
    async registrarDesdeRequest(usuarioId, descripcion, accion, req) {
        const ip = req
            ? req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress
            : undefined;
        return this.bitacoraRepository.create({ usuarioId, descripcion, accion, ip });
    }
    async findAll(page = 1, limit = 20) {
        return this.bitacoraRepository.findAll(page, limit);
    }
    async findByUsuario(usuarioId, page = 1, limit = 20) {
        return this.bitacoraRepository.findByUsuario(usuarioId, page, limit);
    }
    async findById(id) {
        const entry = await this.bitacoraRepository.findById(id);
        if (!entry)
            throw new common_1.NotFoundException(`Registro de bitácora con id "${id}" no encontrado`);
        return entry;
    }
};
exports.BitacoraService = BitacoraService;
exports.BitacoraService = BitacoraService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [bitacora_repository_1.BitacoraRepository])
], BitacoraService);
//# sourceMappingURL=bitacora.service.js.map