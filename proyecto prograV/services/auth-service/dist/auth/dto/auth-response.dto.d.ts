export declare class InstitutionDto {
    id: string;
    nombre: string;
    codigo: string;
}
export declare class AuthResponseDto {
    expires_in: number;
    access_token: string;
    refresh_token: string;
    usuarioID: string;
    institutions: InstitutionDto[];
}
export declare class RefreshResponseDto {
    expires_in: number;
    access_token: string;
    refresh_token: string;
}
