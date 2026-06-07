"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PantallasModule = void 0;
const common_1 = require("@nestjs/common");
const pantallas_controller_1 = require("./pantallas.controller");
const pantallas_service_1 = require("./pantallas.service");
const pantallas_repository_1 = require("./pantallas.repository");
const auth_module_1 = require("../auth/auth.module");
let PantallasModule = class PantallasModule {
};
exports.PantallasModule = PantallasModule;
exports.PantallasModule = PantallasModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule],
        controllers: [pantallas_controller_1.PantallasController],
        providers: [pantallas_service_1.PantallasService, pantallas_repository_1.PantallasRepository],
    })
], PantallasModule);
//# sourceMappingURL=pantallas.module.js.map