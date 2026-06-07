import {
  Controller,
  Post,
  Get,
  Body,
  Headers,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';

import { AuthService }                         from './auth.service';
import { RefreshTokenDto }                     from './dto/refresh-token.dto';
import { AuthResponseDto, RefreshResponseDto } from './dto/auth-response.dto';
import { JwtAuthGuard }                        from './guards/jwt-auth.guard';
import { CurrentUser }                         from '../common/decorators/current-user.decorator';
import { JwtPayload }                          from '../shared/types/jwt-payload.type';

@Controller('')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /login
  @Post('login')
  @HttpCode(HttpStatus.CREATED)
  async login(
    @Headers('usuario')     usuario:     string,
    @Headers('password')    password:    string,
    @Headers('tipousuario') tipousuario: string,
  ): Promise<AuthResponseDto> {
    return this.authService.login(usuario, password, tipousuario);
  }

  // POST /refresh
  @Post('refresh')
  @HttpCode(HttpStatus.CREATED)
  async refresh(@Body() dto: RefreshTokenDto): Promise<RefreshResponseDto> {
    return this.authService.refresh(dto);
  }

  // GET /validate
  @UseGuards(JwtAuthGuard)
  @Get('validate')
  @HttpCode(HttpStatus.OK)
  validate(@CurrentUser() user: JwtPayload): boolean {
    return this.authService.validateToken(user);
  }
}
