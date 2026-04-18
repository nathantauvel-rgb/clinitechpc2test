async function getPrices() {
    const defaultData = [
        { "id": "p1", "type": "service", "name": "Forfait Dépannage Classique", "price": "45", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "" },
        { "id": "p2", "type": "service", "name": "Forfait Maintenance & Sécurité", "price": "75", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "" },
        { "id": "p3", "type": "service", "name": "Forfait Installation Complète", "price": "95", "prefix": "", "suffix": "€", "highlight": true, "subtitle": "" },
        { "id": "p4", "type": "service", "name": "Forfait Transfert de Données", "price": "65", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "" },
        { "id": "p5", "type": "service", "name": "Intervention Internet sur site", "price": "75", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "" },
        { "id": "p6", "type": "service", "name": "Récupération de Données", "price": "120", "prefix": "dès", "suffix": "€", "highlight": false, "subtitle": "(Sur devis selon la panne)" },
        { "id": "pc1", "type": "product", "name": "Internet Station", "price": "899", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "Bureautique & Internet", "cardDescription": "Idéal pour la navigation web, les e-mails et la bureautique légère.", "description": "Adapté pour une utilisation internet et bureautique, Internet Station est la solution idéale pour les professionnels et les particuliers qui cherchent une utilisation simple, rapide et pratique.", "specs": [{"icon":"fa-solid fa-microchip","text":"Processeur Intel Alder Lake 2+4 coeurs G7400 à 3.7 Ghz LGA1700 6Mo (UHD710)"},{"icon":"fa-solid fa-memory","text":"Mémoire 8Go DDR4 Kingston à 3200 Mhz Fury Black"},{"icon":"fa-solid fa-hard-drive","text":"SSD M.2 PCIe4x4 Kingston 500Go NVMe 3.5Go/s-2.1Go/s"},{"icon":"fa-brands fa-windows","text":"Logiciel Microsoft Windows 11 64bit"},{"icon":"fa-solid fa-keyboard","text":"Clavier et Souris Logitech sans fils et optique Desktop MK295 Black"},{"icon":"fa-solid fa-desktop","text":"Ecran Iiyama Full HD 23\" IPS USB Multimédia, pied règlable / pivotable"},{"icon":"fa-brands fa-windows","text":"Installation Complète des logiciels avec activations, mise à jours et optimisations"},{"icon":"fa-solid fa-plug","text":"Sons HD 5.1, HDMI, DP, 8 USB 3.2 et 2.0, 1 PCIex16, PCIex1, M.2, 1Gb Lan"},{"icon":"fa-solid fa-shield-halved","text":"Garantie matériel et main d'œuvre 1 an inclus"}] },
        { "id": "pc2", "type": "product", "name": "Familiale Station", "price": "999", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "Utilisation familiale", "cardDescription": "Le PC polyvalent par excellence pour toute la famille et les devoirs.", "description": "Adapté pour une utilisation familiale et bureautique, Familiale Station est la solution idéale pour les particuliers qui cherchent une utilisation simple, rapide et pratique.", "specs": [{"icon":"fa-solid fa-microchip","text":"Processeur Intel Raptor Lake R 4+8 coeurs i3 14100 à 4.70 Ghz LGA1700 12Mo (UHD 730)"},{"icon":"fa-solid fa-memory","text":"Mémoire 8Go DDR4 Kingston à 3200 Mhz Fury Black"},{"icon":"fa-solid fa-hard-drive","text":"SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s"},{"icon":"fa-brands fa-windows","text":"Logiciel Microsoft Windows 11 64bit"},{"icon":"fa-solid fa-keyboard","text":"Clavier et Souris Logitech sans fils et optique Desktop MK295 Black"},{"icon":"fa-solid fa-desktop","text":"Ecran Iiyama Full HD 23\" IPS USB Multimédia pied règlable / pivotable"},{"icon":"fa-brands fa-windows","text":"Installation Complète des logiciels avec activations, mise à jours et optimisations"},{"icon":"fa-solid fa-plug","text":"Sons HD 5.1, HDMI, DP, 8 USB 3.2 et 2.0, 1 PCIex16, PCIex1, 2xM.2, 2.5Gb Lan"},{"icon":"fa-solid fa-shield-halved","text":"Garantie matériel et main d'œuvre 1 an inclus"}] },
        { "id": "pc3", "type": "product", "name": "Pro Station", "price": "1199", "prefix": "", "suffix": "€", "highlight": true, "subtitle": "Utilisation professionnelle 24h/24", "cardDescription": "Fiabilité et fluidité pour vos logiciels et activités professionnelles.", "description": "Adapté pour une utilisation professionnelle, Pro Station est à la fois puissant et sécurisé. Conçu pour pouvoir être utilisé 24h/24h.", "specs": [{"icon":"fa-solid fa-microchip","text":"Processeur Intel Raptor Lake R 4+8 coeurs i3 14100 à 4.70 Ghz LGA1700 12Mo (UHD 730)"},{"icon":"fa-solid fa-memory","text":"Mémoire 16Go DDR4 Kingston à 3200 Mhz Fury Black (Dual Performance)"},{"icon":"fa-solid fa-hard-drive","text":"SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s"},{"icon":"fa-brands fa-windows","text":"Logiciel Microsoft Windows 11 Professionel 64bit"},{"icon":"fa-solid fa-keyboard","text":"Clavier et Souris Logitech sans fils et optique Desktop MK295 Black"},{"icon":"fa-solid fa-desktop","text":"Ecran Iiyama Full HD 27\" IPS USB Multimédia, pied règlable / pivotable"},{"icon":"fa-brands fa-windows","text":"Installation Complète des logiciels avec activations, mise à jours et optimisations"},{"icon":"fa-solid fa-plug","text":"Sons HD 5.1, HDMI, DP, 8 USB 3.2 et 2.0, 1 PCIex16, PCIex1, 2xM.2, 2.5Gb Lan"},{"icon":"fa-solid fa-shield-halved","text":"Garantie matériel et main d'œuvre 1 an inclus"}] },
        { "id": "pc4", "type": "product", "name": "Multimedia Station", "price": "1399", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "PAO, VAO, SAO Créateurs", "cardDescription": "Conçu pour le divertissement, la retouche photo et le montage vidéo.", "description": "Adapté pour une utilisation internet, bureautique, PAO, VAO, SAO. Le Multimédia Station est la solution pour tous les créateurs de dessins, de retouche d'images, de montage vidéos ou de sons.", "specs": [{"icon":"fa-solid fa-microchip","text":"Processeur Intel Raptor Lake R 14+20 coeurs i5 14500 à 5.0Ghz LGA1700 24Mo (UHD 770)"},{"icon":"fa-solid fa-memory","text":"Mémoire 16Go DDR4 Kingston à 3200 Mhz Fury Black (Dual Performance)"},{"icon":"fa-solid fa-hard-drive","text":"SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s"},{"icon":"fa-brands fa-windows","text":"Logiciel Microsoft Windows 11 64bit"},{"icon":"fa-solid fa-keyboard","text":"Clavier et Souris Logitech sans fils et optique Desktop MK295 Black"},{"icon":"fa-solid fa-desktop","text":"Ecran Iiyama Full HD 27\" IPS USB Multimédia, pied règlable / pivotable"},{"icon":"fa-brands fa-windows","text":"Installation Complète des logiciels avec activations, mise à jours et optimisations"},{"icon":"fa-solid fa-plug","text":"Sons HD 5.1, 2xHDMI, 2xDP, 8xUSB 3.2 et 2.0, 1xPCIex16, PCIex1, 2xM2, 2.5Gb Lan, Wifi 6E"},{"icon":"fa-solid fa-shield-halved","text":"Garantie matériel et main d'œuvre 1 an inclus"}] },
        { "id": "pc5", "type": "product", "name": "Gamer Station", "price": "1699", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "Jeux & Gaming", "cardDescription": "Plongez au cœur de vos jeux avec des graphismes fluides et puissants.", "description": "Adapté pour une utilisation Gaming, Gamer Station est la solution pour tous les joueurs. Grâce à sa puissante graphique profitez des meilleures performances sur les derniers jeux et préparez vous sereinement pour les jeux de demain.", "specs": [{"icon":"fa-solid fa-microchip","text":"Processeur Intel Raptor Lake R 10+16 coeurs i5 14400F à 4.70 Ghz LGA1700 20Mo"},{"icon":"fa-solid fa-memory","text":"Mémoire 16Go DDR4 Kingston à 3200 Mhz Fury Black (Dual Performance)"},{"icon":"fa-solid fa-hard-drive","text":"SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s"},{"icon":"fa-solid fa-gamepad","text":"Carte vidéo PCI-E Gigabyte Nvidia Geforce RTX 4060 8Go GDRR6X OC"},{"icon":"fa-brands fa-windows","text":"Logiciel Microsoft Windows 11 64bit"},{"icon":"fa-solid fa-keyboard","text":"Clavier et Souris Logitech sans fils et optique Desktop MK295 Black"},{"icon":"fa-solid fa-desktop","text":"Ecran Iiyama Gamer Full HD 27\" F-IPS 165Hz USB Multimédia, pied règlable / pivotable"},{"icon":"fa-brands fa-windows","text":"Installation Complète des logiciels avec activations, mise à jours et optimisations"},{"icon":"fa-solid fa-plug","text":"Sons HD 5.1, 2xHDMI, 2xDP, 8xUSB 3.2 et 2.0, 1xPCIex16, PCIex1, 2xM2, 2.5Gb Lan, Wifi 6E"},{"icon":"fa-solid fa-shield-halved","text":"Garantie matériel et main d'œuvre 1 an inclus"}] },
        { "id": "pc6", "type": "product", "name": "Xtrem Station", "price": "2999", "prefix": "", "suffix": "€", "highlight": true, "subtitle": "Caractéristiques prodigieuses", "cardDescription": "Des performances hors normes pour les joueurs les plus exigeants.", "description": "Clinitech PC met à votre disposition, avec le Xtreme Station, un ordinateur aux caractéristiques prodigieuses, apte à répondre à tous vos besoins en matière d'informatique, de divertissements et de jeux.", "specs": [{"icon":"fa-solid fa-microchip","text":"Processeur Intel Raptor Lake R 20+28 coeurs i7 14700F à 5.60 Ghz LGA1700 33Mo"},{"icon":"fa-solid fa-memory","text":"Mémoire 32Go DDR5 Corsair à 6000 Mhz RGB (Dual Performance)"},{"icon":"fa-solid fa-hard-drive","text":"SSD M.2 PCIe4x4 Kingston 2To NVMe 3.5Go/s-2.8Go/s"},{"icon":"fa-solid fa-gamepad","text":"Carte vidéo PCI-E Gigabyte Nvidia Geforce RTX 4070 Super 8Go GDRR6X OC"},{"icon":"fa-brands fa-windows","text":"Logiciel Microsoft Windows 11 64bit"},{"icon":"fa-solid fa-keyboard","text":"Clavier et Souris Logitech sans fils et optique Desktop MK295 Black"},{"icon":"fa-solid fa-desktop","text":"Ecran Iiyama Gamer WQHD 32\" 144Hz Incurvé Multimédia Pied Règlable"},{"icon":"fa-brands fa-windows","text":"Installation Complète des logiciels avec activations, mise à jours et optimisations"},{"icon":"fa-solid fa-plug","text":"Sons HD 5.1, 2xHDMI, 2xDP, 8xUSB 3.2 et 2.0, 1xPCIex16, PCIex1, 2xM2, 2.5Gb Lan, Wifi 6E"},{"icon":"fa-solid fa-shield-halved","text":"Garantie matériel et main d'œuvre 1 an inclus"}] },
        { "id": "pc7", "type": "product", "name": "Ultimate Station", "price": "6999", "prefix": "", "suffix": "€", "highlight": false, "subtitle": "Sommet de la puissance (Gaming 4K / Pro)", "cardDescription": "La machine ultime, sans aucun compromis. Puissance absolue et design.", "description": "Avec Ultimate Station, vous êtes tout simplement au sommet de l'échelle de la puissance rêvée en matière d'informatique. Gamers, laissez-vous surprendre par la puissance graphique grâce à son système graphique unique.", "specs": [{"icon":"fa-solid fa-microchip","text":"Processeur Intel Raptor Lake R 24+32 coeurs i9 14900KF à 6.0Ghz LGA1700 36Mo"},{"icon":"fa-solid fa-memory","text":"Mémoire 64Go DDR5 Corsair à 6000 Mhz RGB (Quad Performance)"},{"icon":"fa-solid fa-hard-drive","text":"SSD M.2 PCIe4x4 Kingston 4To NVMe 7Go/s-7Go/s"},{"icon":"fa-solid fa-gamepad","text":"Carte vidéo PCI-E Gigabyte Nvidia Geforce RTX 4090 24Go GDRR6X OC"},{"icon":"fa-brands fa-windows","text":"Logiciel Microsoft Windows 11 64bit"},{"icon":"fa-solid fa-keyboard","text":"Clavier et Souris Logitech sans fils et optique Desktop MK295 Black"},{"icon":"fa-solid fa-desktop","text":"Ecran Iiyama Gamer 4K 28\" 150Hz F-IPS Multimédia Pied Règlable"},{"icon":"fa-brands fa-windows","text":"Installation Complète des logiciels avec activations, mise à jours et optimisations"},{"icon":"fa-solid fa-plug","text":"Sons HD 5.1, 2xHDMI, 2xDP, 8 USB 3.2 et 2.0, 1xPCIex16, 2xPCIex1, 2xM2, 5Gb Lan, Wifi 6E"},{"icon":"fa-solid fa-shield-halved","text":"Garantie matériel et main d'œuvre 1 an inclus"}] },
        { "id": "pc8", "type": "product", "name": "Portables & Accessoires", "price": "Sur devis", "prefix": "", "suffix": "", "highlight": false, "subtitle": "PC portables, composants & périphériques", "cardDescription": "PC portables selon arrivages, écrans, claviers, souris et accessoires informatiques.", "description": "Clinitech PC propose une sélection de PC portables selon les arrivages ainsi qu'une gamme complète de composants et périphériques : écrans, claviers, souris, et bien plus encore.", "specs": [] }
    ];

    try {
        if (window.location.protocol !== 'file:') {
            const response = await fetch('api/get_data.php?t=' + new Date().getTime());
            if (response.ok) {
                return await response.json();
            }
        }
    } catch (e) {
        console.warn("Fetch failed, falling back to LocalStorage.");
    }

    // Fallback localstorage
    const stored = localStorage.getItem('clinitech_prices');
    if (stored) return JSON.parse(stored);

    // Par défaut
    return defaultData;
}

async function savePrices(prices, password) {
    if (window.location.protocol === 'file:') {
        localStorage.setItem('clinitech_prices', JSON.stringify(prices));
        return true;
    }
    try {
        const response = await fetch('api/save_prices.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prices: prices,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Erreur inconnue du serveur");
        }
        return true;
    } catch (e) {
        console.error("Erreur de sauvegarde:", e);
        // Fallback local:
        localStorage.setItem('clinitech_prices', JSON.stringify(prices));
        return true;
    }
}

// Affiche les tarifs services sur la page d'accueil
async function renderPrices(containerId, filterType = 'service') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '<div style="text-align:center;width:100%;grid-column:1/-1;color:var(--text-light);"><i class="fa-solid fa-spinner fa-spin"></i> Chargement des tarifs...</div>';

    const allPrices = await getPrices();
    const prices = allPrices.filter(p => !p.type || p.type === filterType);

    container.innerHTML = '';

    if (!prices || prices.length === 0) {
        container.innerHTML = '<div style="text-align:center;width:100%;grid-column:1/-1;color:var(--text-light);">Les tarifs sont momentanément indisponibles.</div>';
        return;
    }

    prices.forEach(p => {
        const itemDiv = document.createElement('div');
        itemDiv.className = `price-item ${p.highlight ? 'price-item-highlight' : ''}`;

        let content = `<h4>${p.name}</h4>`;
        content += `<div class="price">`;
        if (p.prefix) content += `<span>${p.prefix} </span>`;
        content += `${p.price}${p.suffix}`;
        content += `</div>`;
        if (p.subtitle) {
            content += `<span style="color: var(--text-light); font-size: 0.85rem; margin-top: 5px;">${p.subtitle}</span>`;
        }

        itemDiv.innerHTML = content;
        container.appendChild(itemDiv);
    });
}

// Injecte le prix et la description courte dans les cartes de produits.html
async function renderProductsInCards() {
    const allPrices = await getPrices();
    const products = allPrices.filter(p => p.type === 'product');

    const cards = document.querySelectorAll('.holo-card');

    cards.forEach(card => {
        const titleEl = card.querySelector('h3');
        if (!titleEl) return;

        const hrefMap = {
            'internet-station.html': 'pc1',
            'familiale-station.html': 'pc2',
            'pro-station.html': 'pc3',
            'multimedia-station.html': 'pc4',
            'gamer-station.html': 'pc5',
            'xtrem-station.html': 'pc6',
            'ultimate-station.html': 'pc7',
            'portables-accessoires.html': 'pc8'
        };

        let matchedProduct = null;
        const parentLink = card.closest('a');
        if (parentLink) {
            const href = parentLink.getAttribute('href');
            if (href && hrefMap[href]) {
                matchedProduct = products.find(p => p.id === hrefMap[href]);
            }
        }

        // Fallback textuel au cas où
        if (!matchedProduct) {
            const titleName = titleEl.textContent.trim().toLowerCase();
            const normalizedTitle = titleName.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

            matchedProduct = products.find(p => {
                const pName = p.name.toLowerCase();
                const normalizedPName = pName.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                
                return normalizedPName.includes(normalizedTitle) ||
                       normalizedTitle.includes(normalizedPName) ||
                       (normalizedTitle.includes('familial') && normalizedPName.includes('familial')) ||
                       (normalizedTitle.includes('extreme') && normalizedPName.includes('xtrem'));
            });
        }

        if (matchedProduct) {
            // Mettre à jour le titre de la carte
            titleEl.textContent = matchedProduct.name;

            // Mettre à jour la description courte de la carte
            const descEl = card.querySelector('p');
            if (descEl && matchedProduct.cardDescription) {
                descEl.textContent = matchedProduct.cardDescription;
            }

            // Injecter le prix
            const priceBox = document.createElement('div');
            priceBox.className = "dynamic-product-price";
            priceBox.style.cssText = "margin-top:15px;padding-top:15px;width:100%;border-top:1px solid rgba(255,255,255,0.05);";

            let priceHtml = `<div style="font-size:1.8rem;font-weight:700;color:var(--tech-primary);font-family:'Poppins',sans-serif;">`;
            if (matchedProduct.prefix) priceHtml += `<span style="font-size:1rem;color:var(--text-light);font-weight:normal;">${matchedProduct.prefix} </span>`;
            priceHtml += `${matchedProduct.price}${matchedProduct.suffix ? ' ' + matchedProduct.suffix : ''}</div>`;

            if (matchedProduct.subtitle) {
                priceHtml += `<div style="font-size:0.85rem;color:#cbd5e1;margin-top:2px;">${matchedProduct.subtitle}</div>`;
            }

            priceBox.innerHTML = priceHtml;

            if (matchedProduct.highlight) {
                card.style.boxShadow = "inset 0 0 30px rgba(59, 130, 246, 0.15)";
            }

            const clickHint = document.createElement('div');
            clickHint.innerHTML = `Voir les détails <i class="fa-solid fa-arrow-right"></i>`;
            clickHint.style.cssText = "margin-top:10px;font-size:0.85rem;color:var(--tech-secondary);font-weight:600;";

            card.appendChild(priceBox);
            card.appendChild(clickHint);
        }
    });
}

// Charge et affiche le contenu complet d'une page produit depuis les données
async function renderProductDetail(productId) {
    const allPrices = await getPrices();
    const p = allPrices.find(x => x.id === productId);
    if (!p) return;

    // Nom du produit
    const nameEl = document.getElementById('product-name');
    if (nameEl && p.name) nameEl.textContent = p.name;

    // Description
    const descEl = document.getElementById('product-description');
    if (descEl && p.description) descEl.textContent = p.description;

    // Caractéristiques techniques
    if (p.specs && p.specs.length > 0) {
        const specsEl = document.getElementById('product-specs');
        if (specsEl) {
            specsEl.innerHTML = p.specs.map(s =>
                `<li><i class="${s.icon}"></i> <span>${s.text}</span></li>`
            ).join('');
        }
    }

    // Prix
    const priceEl = document.getElementById('product-price');
    if (priceEl) {
        let prefixHtml = p.prefix ? `<span style="font-size:1.5rem;color:#94a3b8;font-weight:400;">${p.prefix} </span>` : '';
        priceEl.innerHTML = prefixHtml + p.price + (p.suffix ? ` <span style="font-size:2rem;">${p.suffix}</span>` : '');
    }

    // Sous-titre prix
    const subtitleEl = document.getElementById('product-subtitle');
    if (subtitleEl && p.subtitle) subtitleEl.innerHTML = p.subtitle;

    // Titre de la page (onglet du navigateur)
    if (p.name) document.title = p.name + " - Clinitech PC";

    // Fil d'ariane (Breadcrumb)
    const breadcrumbSpan = document.querySelector('.breadcrumb span');
    if (breadcrumbSpan && p.name) breadcrumbSpan.textContent = p.name;
}
