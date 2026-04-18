<?php
/**
 * login.php - Page de connexion administrateur
 */
define('CLINITECH_ADMIN', true);
require_once __DIR__ . '/api/config.php';

session_name('clinitech_admin');
session_start();

// Si déjà connecté et session valide, rediriger vers l'admin
if (!empty($_SESSION['logged_in']) && !empty($_SESSION['last_activity'])
    && (time() - $_SESSION['last_activity']) < SESSION_LIFETIME) {
    header('Location: admin.php');
    exit;
}

// Si le mot de passe n'est pas encore configuré, rediriger vers setup
if (empty(ADMIN_PASSWORD_HASH)) {
    header('Location: setup.php');
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $password = $_POST['password'] ?? '';

    // Anti-timing-attack : toujours vérifier même si le champ est vide
    $valid = password_verify($password, ADMIN_PASSWORD_HASH);

    if ($valid) {
        // Régénérer l'ID de session pour prévenir la fixation de session
        session_regenerate_id(true);

        $_SESSION['logged_in']    = true;
        $_SESSION['last_activity'] = time();
        // Générer un token CSRF pour les requêtes API
        $_SESSION['csrf_token']   = bin2hex(random_bytes(32));

        header('Location: admin.php');
        exit;
    } else {
        // Délai pour limiter le brute-force
        sleep(1);
        $error = 'Mot de passe incorrect.';
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion Admin - Clinitech PC</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body { font-family: 'Inter', sans-serif; }
    </style>
</head>
<body class="bg-slate-100 min-h-screen flex items-center justify-center">

<div class="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full border border-slate-200">

    <div class="text-center mb-8">
        <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-laptop-medical text-3xl"></i>
        </div>
        <h1 class="text-2xl font-bold text-slate-800" style="font-family: Poppins, sans-serif;">Espace Administrateur</h1>
        <p class="text-slate-500 mt-2 text-sm">Clinitech PC — Gestion du contenu</p>
    </div>

    <?php if ($error): ?>
        <div class="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-5 text-sm text-red-700 flex items-center gap-2">
            <i class="fa-solid fa-circle-xmark"></i>
            <?= htmlspecialchars($error) ?>
        </div>
    <?php endif; ?>

    <?php if (isset($_GET['setup']) && $_GET['setup'] === 'done'): ?>
        <div class="bg-green-50 border border-green-200 rounded-lg px-4 py-3 mb-5 text-sm text-green-700 flex items-center gap-2">
            <i class="fa-solid fa-check-circle"></i>
            Configuration terminée. N'oubliez pas de supprimer <code>setup.php</code>.
        </div>
    <?php endif; ?>

    <?php if (isset($_GET['timeout'])): ?>
        <div class="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-5 text-sm text-amber-700 flex items-center gap-2">
            <i class="fa-solid fa-clock"></i>
            Votre session a expiré. Veuillez vous reconnecter.
        </div>
    <?php endif; ?>

    <form method="POST" autocomplete="off">
        <div class="mb-5">
            <label class="block text-sm font-medium text-slate-700 mb-1.5">Mot de passe administrateur</label>
            <input type="password" name="password" autofocus required
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-800"
                placeholder="••••••••">
        </div>
        <button type="submit"
            class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-sm">
            <i class="fa-solid fa-right-to-bracket mr-2"></i> Se connecter
        </button>
    </form>

    <div class="mt-6 text-center">
        <a href="index.html" class="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors">
            <i class="fa-solid fa-arrow-left mr-1"></i> Retour au site
        </a>
    </div>

</div>

</body>
</html>
