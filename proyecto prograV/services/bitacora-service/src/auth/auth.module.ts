import { Module } from '@nestjs/common';
import { JwtModule }      from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { JwtStrategy }  from './strategies/jwt.strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports:    [ConfigModule],
      inject:     [ConfigService],
      useFactory: (cs: ConfigService) => ({
        secret:      cs.get<string>('jwt.secret'),
        signOptions: { expiresIn: cs.get<string>('jwt.expiresIn', '5m') },
      }),
    }),
  ],
  providers: [JwtStrategy, JwtAuthGuard],
  exports:   [JwtAuthGuard, JwtModule, PassportModule],
})
export class AuthModule {}
