<?php
/**
 * API publique - Lecture des données du site
 * Accessible sans authentification (utilisé par les pages visiteurs)
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache');

$file = __DIR__ . '/../data.json';

if (!file_exists($file)) {
    http_response_code(404);
    echo json_encode(['error' => 'Données introuvables.']);
    exit;
}

echo file_get_contents($file);
