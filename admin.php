<?php
/**
 * admin.php - Dashboard CMS Clinitech PC
 * Protégé par session PHP. Redirige vers login.php si non connecté.
 */
define('CLINITECH_ADMIN', true);
require_once __DIR__ . '/api/config.php';

session_name('clinitech_admin');
session_start();

// Vérification de la session
if (empty($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

// Vérification du timeout
if (!empty($_SESSION['last_activity']) && (time() - $_SESSION['last_activity']) > SESSION_LIFETIME) {
    session_unset();
    session_destroy();
    header('Location: login.php?timeout=1');
    exit;
}
$_SESSION['last_activity'] = time();

// Régénérer le token CSRF si absent
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
$csrfToken = $_SESSION['csrf_token'];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Administration - Clinitech PC</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script>
        tailwind.config = {
            theme: { extend: { fontFamily: { sans: ['Inter','sans-serif'], display: ['Poppins','sans-serif'] } } }
        }
    </script>
    <style>
        body { background-color: #f8fafc; font-family: 'Inter', sans-serif; }
        .hidden { display: none !important; }
        @keyframes slideIn { from { transform:translateX(100%); opacity:0; } to { transform:translateX(0); opacity:1; } }
        .toast { animation: slideIn 0.3s ease-out forwards; }
        .modal-body { max-height: 72vh; overflow-y: auto; }
    </style>
</head>
<body class="text-slate-800 antialiased flex flex-col min-h-screen">

<!-- NAVBAR -->
<nav class="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">
            <div class="flex items-center gap-3">
                <i class="fa-solid fa-laptop-medical text-blue-600 text-2xl"></i>
                <span class="font-display font-bold text-xl text-slate-800">Clinitech PC
                    <span class="text-slate-400 font-normal text-base">| Administration</span>
                </span>
            </div>
            <div class="flex items-center gap-4">
                <button onclick="openPasswordModal()" class="text-slate-500 hover:text-blue-600 text-sm font-medium px-3 py-2 rounded-md hover:bg-slate-50 transition-colors">
                    <i class="fa-solid fa-key mr-1"></i> Mot de passe
                </button>
                <a href="index.html" target="_blank" class="text-slate-500 hover:text-blue-600 text-sm transition-colors">
                    <i class="fa-solid fa-external-link-alt mr-1"></i> Voir le site
                </a>
                <a href="api/logout.php" class="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-2 rounded-md hover:bg-red-50 transition-colors">
                    <i class="fa-solid fa-right-from-bracket mr-1"></i> Déconnexion
                </a>
            </div>
        </div>
    </div>
</nav>

<!-- DASHBOARD -->
<main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

    <!-- SECTION SERVICES -->
    <section class="mb-12">
        <div class="flex justify-between items-end mb-6">
            <div>
                <h2 class="text-3xl font-display font-bold text-slate-800">Prestations de Service</h2>
                <p class="text-slate-500 mt-1">Forfaits et tarifs affichés sur la page d'accueil.</p>
            </div>
            <button onclick="openModal(null,'service')" class="bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-5 rounded-lg shadow-sm transition-all flex items-center gap-2">
                <i class="fa-solid fa-plus"></i> Nouvelle prestation
            </button>
        </div>
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-slate-200">
                    <thead class="bg-slate-50">
                        <tr>
                            <th class="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Titre</th>
                            <th class="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Prix</th>
                            <th class="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Mise en avant</th>
                            <th class="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="servicesTableBody" class="bg-white divide-y divide-slate-200">
                        <tr><td colspan="4" class="text-center py-8 text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i> Chargement...</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </section>

    <!-- SECTION PRODUITS -->
    <section>
        <div class="flex justify-between items-end mb-6">
            <div>
                <h2 class="text-3xl font-display font-bold text-slate-800">Matériel & PC</h2>
                <p class="text-slate-500 mt-1">Gammes de produits : nom, descriptions, caractéristiques techniques et prix.</p>
            </div>
            <button onclick="openModal(null,'product')" class="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 px-5 rounded-lg shadow-sm transition-all flex items-center gap-2">
                <i class="fa-solid fa-plus"></i> Nouveau produit
            </button>
        </div>
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-slate-200">
                    <thead class="bg-slate-50">
                        <tr>
                            <th class="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Produit</th>
                            <th class="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Description courte</th>
                            <th class="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Prix</th>
                            <th class="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Specs</th>
                            <th class="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Avant</th>
                            <th class="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="productsTableBody" class="bg-white divide-y divide-slate-200">
                        <tr><td colspan="6" class="text-center py-8 text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i> Chargement...</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </section>

</main>

<!-- MODAL ÉDITION -->
<div id="itemModal" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true">
    <div class="flex items-center justify-center min-h-screen px-4 py-8">
        <div class="fixed inset-0 bg-slate-900/75 backdrop-blur-sm" onclick="closeModal()"></div>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl border border-slate-200">
            <form id="itemForm" onsubmit="handleSaveItem(event)">

                <!-- En-tête -->
                <div class="px-6 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 class="text-xl font-display font-semibold text-slate-900" id="modalTitle">Modifier</h3>
                    <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-slate-600 transition-colors">
                        <i class="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                <input type="hidden" id="itemId">

                <!-- Corps scrollable -->
                <div class="modal-body px-6 py-5 space-y-5">

                    <!-- Catégorie -->
                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1.5">Catégorie</label>
                        <select id="itemType" onchange="onTypeChange()" class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm">
                            <option value="service">Service de dépannage</option>
                            <option value="product">Produit / Ordinateur</option>
                        </select>
                    </div>

                    <!-- Nom -->
                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1.5">Nom <span class="text-red-500">*</span></label>
                        <input type="text" id="itemName" required class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="ex: Pro Station">
                    </div>

                    <!-- Champs produit uniquement -->
                    <div id="productOnlyFields" class="hidden space-y-5">

                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1.5">
                                Description courte
                                <span class="text-slate-400 font-normal">(page Produits — carte)</span>
                            </label>
                            <textarea id="itemCardDescription" rows="2" class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none" placeholder="ex: Fiabilité et fluidité pour vos activités professionnelles."></textarea>
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1.5">
                                Description complète
                                <span class="text-slate-400 font-normal">(page du produit)</span>
                            </label>
                            <textarea id="itemDescription" rows="3" class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none" placeholder="ex: Adapté pour une utilisation professionnelle..."></textarea>
                        </div>

                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <label class="block text-sm font-medium text-slate-700">Caractéristiques techniques</label>
                                <button type="button" onclick="addSpecRow('','')"
                                    class="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 px-3 py-1 rounded-md transition-colors font-medium">
                                    <i class="fa-solid fa-plus mr-1"></i> Ajouter
                                </button>
                            </div>
                            <p class="text-xs text-slate-400 mb-2">
                                Icône Font Awesome : <code class="bg-slate-100 px-1 py-0.5 rounded">fa-solid fa-microchip</code>
                                ou <code class="bg-slate-100 px-1 py-0.5 rounded">fa-brands fa-windows</code>
                            </p>
                            <div id="specsContainer" class="space-y-2"></div>
                        </div>
                    </div>

                    <!-- Prix -->
                    <div class="grid grid-cols-12 gap-3">
                        <div class="col-span-3">
                            <label class="block text-sm font-medium text-slate-700 mb-1.5">Préfixe</label>
                            <input type="text" id="itemPrefix" class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="ex: dès">
                        </div>
                        <div class="col-span-6">
                            <label class="block text-sm font-medium text-slate-700 mb-1.5">Prix <span class="text-red-500">*</span></label>
                            <input type="text" id="itemPrice" required class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="ex: 1199 ou Sur devis">
                        </div>
                        <div class="col-span-3">
                            <label class="block text-sm font-medium text-slate-700 mb-1.5">Suffixe</label>
                            <input type="text" id="itemSuffix" class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" value="€">
                        </div>
                    </div>

                    <!-- Sous-titre -->
                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1.5">Sous-titre <span class="text-slate-400 font-normal">(affiché sous le prix)</span></label>
                        <input type="text" id="itemSubtitle" class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="ex: Bureautique & Internet">
                    </div>

                    <!-- Mise en avant -->
                    <div class="flex items-center gap-3 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                        <input type="checkbox" id="itemHighlight" class="h-5 w-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer">
                        <label for="itemHighlight" class="text-sm font-medium text-slate-700 cursor-pointer">
                            Mettre en avant <span class="text-slate-500 font-normal">(cadre bleu spécial)</span>
                        </label>
                    </div>

                </div>

                <!-- Pied de modal -->
                <div class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3 rounded-b-2xl">
                    <button type="button" onclick="closeModal()" class="px-5 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">
                        Annuler
                    </button>
                    <button type="submit" id="saveBtn" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                        <i class="fa-solid fa-save"></i> Enregistrer
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- MODAL CHANGEMENT DE MOT DE PASSE -->
<div id="passwordModal" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true">
    <div class="flex items-center justify-center min-h-screen px-4">
        <div class="fixed inset-0 bg-slate-900/75 backdrop-blur-sm" onclick="closePasswordModal()"></div>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-200">
            <form id="passwordForm" onsubmit="handlePasswordChange(event)">
                <div class="px-6 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 class="text-xl font-display font-semibold text-slate-900">Modifier le mot de passe</h3>
                    <button type="button" onclick="closePasswordModal()" class="text-slate-400 hover:text-slate-600 transition-colors">
                        <i class="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>
                <div class="px-6 py-5 space-y-4">
                    <div id="passwordError" class="hidden bg-red-50 text-red-700 text-sm p-3 rounded-lg border border-red-200"></div>
                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1.5">Mot de passe actuel</label>
                        <input type="password" id="currentPassword" required class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1.5">Nouveau mot de passe</label>
                        <input type="password" id="newPassword" required minlength="8" class="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Minimum 8 caractères">
                    </div>
                </div>
                <div class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3 rounded-b-2xl">
                    <button type="button" onclick="closePasswordModal()" class="px-5 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Annuler</button>
                    <button type="submit" id="savePasswordBtn" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                        <i class="fa-solid fa-save"></i> Confirmer
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- TOAST -->
<div id="toast" class="fixed top-20 right-4 z-50 hidden toast">
    <div id="toastContent" class="bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3">
        <i class="fa-solid fa-check-circle text-xl"></i>
        <span class="font-medium">Modifications enregistrées</span>
    </div>
</div>

<script>
    // Token CSRF injecté côté serveur PHP (jamais dans un fichier JS séparé)
    const CSRF_TOKEN = '<?= htmlspecialchars($csrfToken, ENT_QUOTES) ?>';

    let currentData = [];

    // ---- CHARGEMENT INITIAL ----
    async function loadData() {
        try {
            const res = await fetch('api/get_data.php?t=' + Date.now());
            if (!res.ok) throw new Error('Erreur HTTP ' + res.status);
            currentData = await res.json();
            renderTables();
        } catch(e) {
            showToast('Erreur de chargement : ' + e.message, 'error');
        }
    }

    // ---- RENDU DES TABLEAUX ----
    function renderTables() {
        const sTbody = document.getElementById('servicesTableBody');
        const pTbody = document.getElementById('productsTableBody');
        sTbody.innerHTML = '';
        pTbody.innerHTML = '';

        const services = currentData.filter(p => p.type === 'service');
        const products  = currentData.filter(p => p.type === 'product');

        if (!services.length) {
            sTbody.innerHTML = emptyRow(4, 'Aucune prestation enregistrée');
        } else {
            services.forEach(p => sTbody.appendChild(buildServiceRow(p)));
        }

        if (!products.length) {
            pTbody.innerHTML = emptyRow(6, 'Aucun produit enregistré');
        } else {
            products.forEach(p => pTbody.appendChild(buildProductRow(p)));
        }
    }

    function emptyRow(cols, msg) {
        return `<tr><td colspan="${cols}" class="text-center py-8 text-slate-400 italic">${msg}</td></tr>`;
    }

    function badge(yes) {
        return yes
            ? `<span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-700 border border-blue-200">Oui</span>`
            : `<span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-500 border border-slate-200">Non</span>`;
    }

    function idBadge(id) {
        return `<span class="ml-1.5 text-[10px] font-mono bg-slate-100 text-slate-400 border border-slate-200 px-1 py-0.5 rounded">
            ${escHtml(id)}</span>`;
    }

    function actionBtns(id) {
        return `
            <button onclick="openModal('${escHtml(id)}')" title="Modifier"
                class="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 p-2 rounded-md mr-1.5 transition-colors">
                <i class="fa-solid fa-pen text-xs"></i>
            </button>
            <button onclick="deleteItem('${escHtml(id)}')" title="Supprimer"
                class="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-md transition-colors">
                <i class="fa-solid fa-trash text-xs"></i>
            </button>`;
    }

    function buildServiceRow(p) {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50 transition-colors';
        const price = (p.prefix ? p.prefix + ' ' : '') + p.price + (p.suffix || '');
        tr.innerHTML = `
            <td class="px-6 py-4">
                <div class="text-sm font-medium text-slate-900 flex items-center flex-wrap">${escHtml(p.name)} ${idBadge(p.id)}</div>
                ${p.subtitle ? `<div class="text-xs text-slate-400 mt-0.5">${escHtml(p.subtitle)}</div>` : ''}
            </td>
            <td class="px-6 py-4 whitespace-nowrap"><span class="text-sm font-semibold text-slate-700">${escHtml(price)}</span></td>
            <td class="px-6 py-4 whitespace-nowrap text-center">${badge(p.highlight)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-right">${actionBtns(p.id)}</td>
        `;
        return tr;
    }

    function buildProductRow(p) {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50 transition-colors';
        const price = (p.prefix ? p.prefix + ' ' : '') + p.price + (p.suffix ? ' ' + p.suffix : '');
        const specsCount = Array.isArray(p.specs) ? p.specs.length : 0;
        const specsBadge = specsCount > 0
            ? `<span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-700 border border-green-200">${specsCount} ligne${specsCount > 1 ? 's' : ''}</span>`
            : `<span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-400 border border-slate-200">0</span>`;
        tr.innerHTML = `
            <td class="px-6 py-4">
                <div class="text-sm font-medium text-slate-900 flex items-center flex-wrap">${escHtml(p.name)} ${idBadge(p.id)}</div>
                ${p.subtitle ? `<div class="text-xs text-slate-400 mt-0.5">${escHtml(p.subtitle)}</div>` : ''}
            </td>
            <td class="px-6 py-4 max-w-xs">
                <div class="text-xs text-slate-500 truncate">${p.cardDescription ? escHtml(p.cardDescription) : '<span class="italic text-slate-300">—</span>'}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap"><span class="text-sm font-semibold text-slate-700">${escHtml(price)}</span></td>
            <td class="px-6 py-4 whitespace-nowrap text-center">${specsBadge}</td>
            <td class="px-6 py-4 whitespace-nowrap text-center">${badge(p.highlight)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-right">${actionBtns(p.id)}</td>
        `;
        return tr;
    }

    // ---- MODAL ----
    function onTypeChange() {
        const isProduct = document.getElementById('itemType').value === 'product';
        document.getElementById('productOnlyFields').classList.toggle('hidden', !isProduct);
    }

    function openModal(id = null, defaultType = 'service') {
        document.getElementById('itemForm').reset();
        document.getElementById('itemId').value = '';
        document.getElementById('specsContainer').innerHTML = '';
        document.getElementById('itemSuffix').value = '€';

        let type = defaultType;
        if (id) {
            const item = currentData.find(p => p.id === id);
            if (!item) return;
            type = item.type || 'service';

            document.getElementById('modalTitle').textContent = 'Modifier : ' + item.name;
            document.getElementById('itemId').value    = item.id;
            document.getElementById('itemType').value  = type;
            document.getElementById('itemName').value  = item.name || '';
            document.getElementById('itemPrefix').value = item.prefix || '';
            document.getElementById('itemPrice').value  = item.price || '';
            document.getElementById('itemSuffix').value = item.suffix !== undefined ? item.suffix : '€';
            document.getElementById('itemSubtitle').value = item.subtitle || '';
            document.getElementById('itemHighlight').checked = !!item.highlight;

            if (type === 'product') {
                document.getElementById('itemCardDescription').value = item.cardDescription || '';
                document.getElementById('itemDescription').value     = item.description || '';
                (item.specs || []).forEach(s => addSpecRow(s.icon, s.text));
            }
        } else {
            document.getElementById('modalTitle').textContent = type === 'product' ? 'Nouveau produit' : 'Nouvelle prestation';
            document.getElementById('itemType').value = type;
        }

        document.getElementById('productOnlyFields').classList.toggle('hidden', type !== 'product');
        document.getElementById('itemModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        document.getElementById('itemModal').classList.add('hidden');
        document.body.style.overflow = '';
    }

    // ---- SPECS ----
    function addSpecRow(icon = '', text = '') {
        const c = document.getElementById('specsContainer');
        const row = document.createElement('div');
        row.className = 'spec-row flex gap-2 items-center';
        row.innerHTML = `
            <input type="text" class="spec-icon w-48 px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-400 font-mono bg-slate-50"
                value="${escHtml(icon)}" placeholder="fa-solid fa-microchip">
            <input type="text" class="spec-text flex-1 px-2 py-1.5 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
                value="${escHtml(text)}" placeholder="Libellé de la caractéristique">
            <button type="button" onclick="this.closest('.spec-row').remove()"
                class="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors flex-shrink-0" title="Supprimer">
                <i class="fa-solid fa-times text-xs"></i>
            </button>
        `;
        c.appendChild(row);
    }

    function getSpecs() {
        return Array.from(document.querySelectorAll('#specsContainer .spec-row')).map(row => ({
            icon: row.querySelector('.spec-icon').value.trim(),
            text: row.querySelector('.spec-text').value.trim()
        })).filter(s => s.text);
    }

    // ---- SAUVEGARDE ----
    async function handleSaveItem(e) {
        e.preventDefault();
        const saveBtn = document.getElementById('saveBtn');
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enregistrement...';

        const id   = document.getElementById('itemId').value;
        const type = document.getElementById('itemType').value;

        const newItem = {
            id:        id || (type === 'product' ? 'pc_' : 'p_') + Date.now(),
            type:      type,
            name:      document.getElementById('itemName').value.trim(),
            prefix:    document.getElementById('itemPrefix').value.trim(),
            price:     document.getElementById('itemPrice').value.trim(),
            suffix:    document.getElementById('itemSuffix').value.trim(),
            subtitle:  document.getElementById('itemSubtitle').value.trim(),
            highlight: document.getElementById('itemHighlight').checked,
        };

        if (type === 'product') {
            newItem.cardDescription = document.getElementById('itemCardDescription').value.trim();
            newItem.description     = document.getElementById('itemDescription').value.trim();
            newItem.specs           = getSpecs();
        }

        let updated = [...currentData];
        if (id) {
            const idx = updated.findIndex(p => p.id === id);
            if (idx !== -1) updated[idx] = newItem;
        } else {
            updated.push(newItem);
        }

        try {
            const res = await fetch('api/save_data.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': CSRF_TOKEN
                },
                body: JSON.stringify(updated)
            });

            const result = await res.json();

            if (!res.ok) {
                if (res.status === 401) {
                    window.location.href = 'login.php?timeout=1';
                    return;
                }
                throw new Error(result.error || 'Erreur inconnue');
            }

            currentData = updated;
            closeModal();
            renderTables();
            showToast('Modifications enregistrées avec succès', 'success');
        } catch(err) {
            showToast('Erreur : ' + err.message, 'error');
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerHTML = '<i class="fa-solid fa-save"></i> Enregistrer';
        }
    }

    async function deleteItem(id) {
        const item = currentData.find(p => p.id === id);
        if (!confirm(`Supprimer "${item?.name || id}" ?\nCette action est irréversible.`)) return;

        const updated = currentData.filter(p => p.id !== id);

        try {
            const res = await fetch('api/save_data.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': CSRF_TOKEN
                },
                body: JSON.stringify(updated)
            });

            if (!res.ok) {
                const r = await res.json();
                if (res.status === 401) { window.location.href = 'login.php?timeout=1'; return; }
                throw new Error(r.error || 'Erreur inconnue');
            }

            currentData = updated;
            renderTables();
            showToast('Élément supprimé', 'success');
        } catch(err) {
            showToast('Erreur : ' + err.message, 'error');
        }
    }

    // ---- TOAST ----
    function showToast(msg, type = 'success') {
        const toast   = document.getElementById('toast');
        const content = document.getElementById('toastContent');
        const isOk    = type === 'success';
        content.className = `${isOk ? 'bg-green-500' : 'bg-red-500'} text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3`;
        content.innerHTML = `<i class="fa-solid ${isOk ? 'fa-check-circle' : 'fa-circle-xmark'} text-xl"></i><span class="font-medium">${escHtml(msg)}</span>`;
        toast.classList.remove('hidden');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.add('hidden'), 3500);
    }
    
    // ---- GESTION DU MOT DE PASSE ----
    function openPasswordModal() {
        document.getElementById('passwordForm').reset();
        document.getElementById('passwordError').classList.add('hidden');
        document.getElementById('passwordModal').classList.remove('hidden');
    }

    function closePasswordModal() {
        document.getElementById('passwordModal').classList.add('hidden');
    }

    async function handlePasswordChange(e) {
        e.preventDefault();
        const btn = document.getElementById('savePasswordBtn');
        const errDiv = document.getElementById('passwordError');
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Modification...';
        errDiv.classList.add('hidden');

        try {
            const res = await fetch('api/change_password.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    csrf_token: CSRF_TOKEN,
                    current_password: document.getElementById('currentPassword').value,
                    new_password: document.getElementById('newPassword').value
                })
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error || 'Erreur inconnue');

            closePasswordModal();
            showToast('Mot de passe modifié avec succès', 'success');
        } catch (err) {
            errDiv.textContent = err.message;
            errDiv.classList.remove('hidden');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-save"></i> Confirmer';
        }
    }

    // ---- UTILITAIRES ----
    function escHtml(str) {
        return String(str ?? '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }

    // Fermer modal avec Échap
    document.addEventListener('keydown', e => { 
        if (e.key === 'Escape') { closeModal(); closePasswordModal(); } 
    });

    // Chargement initial
    loadData();
</script>

</body>
</html>
