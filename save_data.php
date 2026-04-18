<?php
/**
 * API protégée - Sauvegarde des données
 * Nécessite une session PHP active (connexion via login.php)
 * Aucun mot de passe transmis en JavaScript.
 */
define('CLINITECH_ADMIN', true);
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

// Démarrer et vérifier la session
session_name('clinitech_admin');
session_start();

// Vérification de la session
if (empty($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    http_response_code(401);
    echo json_encode(['error' => 'Non autorisé. Veuillez vous reconnecter.']);
    exit;
}

// Vérification du timeout de session
if (!empty($_SESSION['last_activity']) && (time() - $_SESSION['last_activity']) > SESSION_LIFETIME) {
    session_unset();
    session_destroy();
    http_response_code(401);
    echo json_encode(['error' => 'Session expirée. Veuillez vous reconnecter.']);
    exit;
}
$_SESSION['last_activity'] = time();

// Vérification du token CSRF
$headers = getallheaders();
$csrfToken = $headers['X-CSRF-Token'] ?? '';
if (empty($csrfToken) || $csrfToken !== ($_SESSION['csrf_token'] ?? '')) {
    http_response_code(403);
    echo json_encode(['error' => 'Token de sécurité invalide.']);
    exit;
}

// Vérification méthode HTTP
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée.']);
    exit;
}

// Lecture et validation du body JSON
$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody, true);

if (json_last_error() !== JSON_ERROR_NONE || !is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Données JSON invalides.']);
    exit;
}

// Validation basique de la structure des données
foreach ($data as $item) {
    if (empty($item['id']) || empty($item['type']) || !isset($item['price'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Structure de données invalide.']);
        exit;
    }
    if (!in_array($item['type'], ['service', 'product'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Type d\'élément invalide.']);
        exit;
    }
}

// Écriture du fichier
$jsonOutput = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
if (file_put_contents(DATA_FILE, $jsonOutput) === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Impossible d\'écrire le fichier. Vérifiez les permissions.']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'Données enregistrées avec succès.']);
