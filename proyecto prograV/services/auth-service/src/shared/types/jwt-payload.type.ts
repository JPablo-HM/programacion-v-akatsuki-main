export interface JwtPayload {
  sub:           string;
  email:         string;
  username:      string;
  tipoUsuario:   string;
  instituciones: string[];
  iat?:          number;
  exp?:          number;
}
