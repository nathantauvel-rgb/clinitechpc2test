<?php
/**
 * api/change_password.php - Modifie le mot de passe administrateur
 */
define('CLINITECH_ADMIN', true);
require_once __DIR__ . '/config.php';

session_name('clinitech_admin');
session_start();

header('Content-Type: application/json');

// Vérifications de sécurité (Session + CSRF)
if (empty($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    http_response_code(401);
    exit(json_encode(['error' => 'Non autorisé.']));
}

$data = json_decode(file_get_contents('php://input'), true);

if (empty($data['csrf_token']) || $data['csrf_token'] !== $_SESSION['csrf_token']) {
    http_response_code(403);
    exit(json_encode(['error' => 'Token de sécurité invalide.']));
}

$current_password = $data['current_password'] ?? '';
$new_password = $data['new_password'] ?? '';

// Vérifier l'ancien mot de passe
if (!password_verify($current_password, ADMIN_PASSWORD_HASH)) {
    http_response_code(400);
    exit(json_encode(['error' => 'Le mot de passe actuel est incorrect.']));
}

// Vérifier la longueur du nouveau mot de passe
if (strlen($new_password) < 8) {
    http_response_code(400);
    exit(json_encode(['error' => 'Le nouveau mot de passe doit faire au moins 8 caractères.']));
}

// Mettre à jour le fichier config.php
$configFile = __DIR__ . '/config.php';
$configContent = file_get_contents($configFile);

$newHash = password_hash($new_password, PASSWORD_BCRYPT, ['cost' => 12]);
$newContent = preg_replace("/define\('ADMIN_PASSWORD_HASH',\s*'.*?'\);/", "define('ADMIN_PASSWORD_HASH', '" . addslashes($newHash) . "');", $configContent);

file_put_contents($configFile, $newContent);

echo json_encode(['success' => true]);