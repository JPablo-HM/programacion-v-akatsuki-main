import { IsOptional, IsString, Matches } from 'class-validator';

export class UpdatePantallaDto {
  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 ]+$/, { message: 'El nombre solo puede contener letras, números y espacios' })
  nombre?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 ]+$/, { message: 'La descripción solo puede contener letras, números y espacios' })
  descripcion?: string;

  @IsOptional()
  @IsString()
  ruta?: string;
}
