<?php
/**
 * setup.php - Configuration initiale du mot de passe administrateur
 * À SUPPRIMER ou RENOMMER après la première utilisation.
 */
define('CLINITECH_ADMIN', true);
$configFile = __DIR__ . '/api/config.php';

// Si un hash est déjà configuré, rediriger vers l'admin
$configContent = file_get_contents($configFile);
if (preg_match("/define\('ADMIN_PASSWORD_HASH',\s*'(.+)'\)/", $configContent, $m) && !empty($m[1])) {
    header('Location: login.php?setup=done');
    exit;
}

$error = '';
$success = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $password = $_POST['password'] ?? '';
    $confirm  = $_POST['confirm']  ?? '';

    if (strlen($password) < 8) {
        $error = 'Le mot de passe doit contenir au moins 8 caractères.';
    } elseif ($password !== $confirm) {
        $error = 'Les deux mots de passe ne correspondent pas.';
    } else {
        $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
        $newConfig = "<?php\n"
            . "if (!defined('CLINITECH_ADMIN')) { http_response_code(403); exit('Accès interdit.'); }\n"
            . "define('ADMIN_PASSWORD_HASH', '" . addslashes($hash) . "');\n"
            . "define('SESSION_LIFETIME', 3600);\n"
            . "define('DATA_FILE', __DIR__ . '/data.json');\n";

        if (file_put_contents($configFile, $newConfig) !== false) {
            $success = true;
        } else {
            $error = 'Impossible d\'écrire le fichier config.php. Vérifiez les permissions du dossier api/.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Configuration - Clinitech PC</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="bg-slate-100 min-h-screen flex items-center justify-center font-['Inter']">

<div class="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full border border-slate-200">

    <?php if ($success): ?>
        <div class="text-center">
            <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fa-solid fa-check text-3xl"></i>
            </div>
            <h1 class="text-2xl font-bold text-slate-800 mb-2" style="font-family: Poppins, sans-serif;">Mot de passe configuré !</h1>
            <p class="text-slate-500 mb-6">La configuration est terminée. <strong class="text-red-600">Supprimez le fichier <code>setup.php</code></strong> de votre serveur pour sécuriser votre site.</p>
            <a href="login.php" class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                <i class="fa-solid fa-arrow-right mr-2"></i> Aller à la connexion
            </a>
        </div>

    <?php else: ?>
        <div class="text-center mb-8">
            <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fa-solid fa-gear text-3xl"></i>
            </div>
            <h1 class="text-2xl font-bold text-slate-800" style="font-family: Poppins, sans-serif;">Configuration initiale</h1>
            <p class="text-slate-500 mt-2">Définissez le mot de passe administrateur. Il sera stocké de manière sécurisée (hashé en bcrypt).</p>
        </div>

        <div class="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6 text-sm text-amber-800">
            <i class="fa-solid fa-triangle-exclamation mr-1"></i>
            <strong>Important :</strong> Supprimez ce fichier <code>setup.php</code> après configuration.
        </div>

        <?php if ($error): ?>
            <div class="bg-red-50 border border-red-200 rounded-lg p-3 mb-5 text-sm text-red-700">
                <i class="fa-solid fa-circle-xmark mr-1"></i> <?= htmlspecialchars($error) ?>
            </div>
        <?php endif; ?>

        <form method="POST" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Mot de passe <span class="text-red-500">*</span></label>
                <input type="password" name="password" required minlength="8"
                    class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Minimum 8 caractères">
            </div>
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Confirmer le mot de passe <span class="text-red-500">*</span></label>
                <input type="password" name="confirm" required minlength="8"
                    class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Répétez le mot de passe">
            </div>
            <button type="submit"
                class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-sm mt-2">
                <i class="fa-solid fa-lock mr-2"></i> Configurer le mot de passe
            </button>
        </form>
    <?php endif; ?>

</div>

</body>
</html>
