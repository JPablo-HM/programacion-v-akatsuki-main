-- ============================================================
-- db_auth — Base de datos del Microservicio de Login (SRV1)
-- Proyecto: Carnet Digital CUC
-- Motor:    MySQL 8.0+
-- Charset:  utf8mb4 / utf8mb4_unicode_ci
-- ============================================================

CREATE DATABASE IF NOT EXISTS db_auth
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE db_auth;

-- ------------------------------------------------------------
-- refresh_tokens
--
-- Almacena los tokens de refresco emitidos por el endpoint
-- POST /login. Se usan para obtener un nuevo access token
-- a través del endpoint POST /refresh sin necesidad de
-- volver a ingresar credenciales.
--
-- El JWT (access token) NO se almacena aquí porque es
-- stateless: su validez se verifica por firma criptográfica,
-- no por consulta a base de datos.
--
-- Relación: usuario_id → db_usuarios.usuarios(id)
-- (FK a nivel de aplicación, no de motor, por ser BDs separadas)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS refresh_tokens (
  id          CHAR(36)     NOT NULL DEFAULT (UUID()),
  token       VARCHAR(500) NOT NULL,
  usuario_id  CHAR(36)     NOT NULL,
  expires_at  DATETIME(3)  NOT NULL,
  revocado    TINYINT(1)   NOT NULL DEFAULT 0,
  created_at  DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

  PRIMARY KEY (id),

  -- Garantiza que no existan dos tokens con el mismo valor
  CONSTRAINT uq_refresh_token UNIQUE (token),

  -- Búsqueda rápida por usuario (listar sesiones activas)
  INDEX idx_usuario_id (usuario_id),

  -- Búsqueda por token (endpoint /refresh)
  INDEX idx_token (token(100)),

  -- Limpieza de tokens expirados
  INDEX idx_expires_at (expires_at)

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- Datos de verificación (opcional)
-- Confirma que la tabla fue creada correctamente
-- ============================================================
SELECT
  TABLE_NAME       AS 'Tabla',
  ENGINE           AS 'Motor',
  TABLE_COLLATION  AS 'Collation',
  TABLE_ROWS       AS 'Registros'
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'db_auth';
