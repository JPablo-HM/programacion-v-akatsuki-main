import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';

import appConfig from './config/app.config';
import jwtConfig  from './config/jwt.config';

import { PrismaModule }  from './prisma/prisma.module';
import { AuthModule }    from './auth/auth.module';
import { UsersModule }   from './users/users.module';

import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:    true,
      load:        [appConfig, jwtConfig],
      envFilePath: '.env',
    }),
    PrismaModule,
    UsersModule,
    AuthModule,
  ],
  providers: [
    {
      provide:   APP_FILTER,
      useClass:  AllExceptionsFilter,
    },
  ],
})
export class AppModule {}
