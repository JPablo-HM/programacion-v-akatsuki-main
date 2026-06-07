import { IsNotEmpty, IsString } from 'class-validator';

export class RefreshTokenDto {
  @IsNotEmpty({ message: 'El refresh_token no puede estar vacío' })
  @IsString()
  refresh_token: string;
}
