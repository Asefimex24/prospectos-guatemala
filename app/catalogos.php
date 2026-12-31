<?php

require_once __DIR__ . '/conexion.php';

/** Opciones activas de cada catálogo: ['sucursales' => [['id' => 1, 'nombre' => '…'], …], …] */
function listarCatalogos(): array
{
    $catalogos = [];
    foreach (['sucursales', 'distribuidores', 'productos', 'unidades'] as $tabla) {
        $catalogos[$tabla] = conexion()
            ->query("SELECT id, nombre FROM $tabla WHERE activo = 1 ORDER BY nombre")
            ->fetchAll();
    }
    return $catalogos;
}
