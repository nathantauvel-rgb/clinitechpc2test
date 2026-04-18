<?php
/**
 * Configuration Clinitech PC - Admin
 * Ce fichier est inclus uniquement par les scripts PHP autorisés.
 * Il n'est jamais accessible directement via HTTP (garde PHP + .htaccess).
 */
if (!defined('CLINITECH_ADMIN')) {
    http_response_code(403);
    exit('Accès interdit.');
}

// Hash bcrypt du mot de passe administrateur.
// Généré via setup.php lors de la première configuration.
// Pour réinitialiser : relancez setup.php ou utilisez php -r "echo password_hash('votre_mdp', PASSWORD_BCRYPT);"
define('ADMIN_PASSWORD_HASH', '');

// Durée de session en secondes (3600 = 1 heure)
define('SESSION_LIFETIME', 3600);

// Chemin vers le fichier de données
define('DATA_FILE', __DIR__ . '/../data.json');
