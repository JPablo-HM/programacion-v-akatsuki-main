import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret:           process.env.JWT_SECRET || 'default_jwt_secret_CHANGE_IN_PRODUCTION_32chars',
  expiresIn:        process.env.JWT_EXPIRES_IN        || '5m',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
}));
