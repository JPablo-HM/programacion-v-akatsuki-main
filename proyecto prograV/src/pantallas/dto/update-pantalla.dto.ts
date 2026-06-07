import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsBoolean,
  MaxLength,
  Matches,
} from 'class-validator';

export class UpdatePantallaDto {
  @IsOptional()
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @IsString()
  @MaxLength(100)
  @Matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s]+$/, {
    message: 'El nombre solo puede contener letras, números y espacios',
  })
  @Transform(({ value }) => value?.trim())
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  @Transform(({ value }) => value?.trim())
  descripcion?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'La ruta no puede estar vacía' })
  @IsString()
  @MaxLength(200)
  @Matches(/^\/[a-zA-Z0-9\-_/]*$/, {
    message: 'La ruta debe comenzar con / y solo contener letras, números, guiones y barras',
  })
  @Transform(({ value }) => value?.trim().toLowerCase())
  ruta?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
