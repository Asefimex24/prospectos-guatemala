<?php

function conexion(): PDO
{
    static $pdo = null;

    if ($pdo === null) {
        $env = parse_ini_file(__DIR__ . '/../.env', false, INI_SCANNER_RAW);
        if ($env === false) {
            throw new RuntimeException('No se pudo leer el archivo .env');
        }

        $pdo = new PDO(
            "mysql:host={$env['DB_HOST']};port={$env['DB_PORT']};dbname={$env['DB_NAME']};charset=utf8mb4",
            $env['DB_USER'],
            $env['DB_PASS'],
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]
        );
    }

    return $pdo;
}
