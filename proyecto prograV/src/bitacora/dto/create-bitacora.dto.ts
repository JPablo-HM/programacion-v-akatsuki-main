import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateBitacoraDto {
  usuarioId?: string;

  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  @IsString()
  @MaxLength(500)
  @Transform(({ value }) => value?.trim())
  descripcion: string;

  @IsNotEmpty({ message: 'La acción no puede estar vacía' })
  @IsString()
  @MaxLength(100)
  @Transform(({ value }) => value?.trim().toUpperCase())
  accion: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  ip?: string;
}
