import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateBitacoraDto {
  usuarioId?:  string; // se sobreescribe con el JWT, no viene del body

  @IsNotEmpty({ message: 'La descripción es requerida' })
  @IsString()
  descripcion: string;

  @IsNotEmpty({ message: 'La acción es requerida' })
  @IsString()
  accion: string;

  @IsOptional()
  @IsString()
  ip?: string;
}
