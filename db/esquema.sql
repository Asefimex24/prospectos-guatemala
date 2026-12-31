-- Tablas de catálogos del formulario de registro.
-- Se puede ejecutar varias veces: no duplica ni borra datos.
-- Antes, crea la base de datos y selecciónala:
--   CREATE DATABASE prospectos_guatemala CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

SET NAMES utf8mb4;

-- activo = 0 quita la opción del formulario sin borrarla.

CREATE TABLE IF NOT EXISTS sucursales (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  activo TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS distribuidores (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  activo TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS productos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  activo TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS unidades (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  activo TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO sucursales (nombre) VALUES
  ('CAES'), ('Malacatán'), ('Mazatenango'), ('Morales'), ('Petén'), ('Puerto San José');

INSERT IGNORE INTO distribuidores (nombre) VALUES
  ('Khe Motors'), ('Moto Galería');

INSERT IGNORE INTO productos (nombre) VALUES
  ('C-Fácil'), ('C-Móvil');

-- "PLus" está escrito igual que en el Excel, para que coincida con los registros existentes.
INSERT IGNORE INTO unidades (nombre) VALUES
  ('Ape City 200'), ('Ape City NXT PLus 230'), ('Ape Xtra DX 230'), ('Ape Xtra 501'), ('Khe Motors');
