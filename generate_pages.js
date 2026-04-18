const fs = require('fs');
const path = require('path');

const template = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{name} - Clinitech PC</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --bg-color: #050810; --text-main: #f8fafc; --text-light: #94a3b8; --tech-primary: #3b82f6; --tech-secondary: #6366f1; }
        body { font-family: 'Inter', sans-serif; background-color: #050810; color: var(--text-main); margin: 0; padding: 0; }
        .container { max-width: 1200px; margin: 0 auto; padding: 120px 20px 60px; position: relative; z-index: 10; }
        h1 { font-family: 'Poppins', sans-serif; font-size: 3rem; color: white; background: linear-gradient(90deg, #3b82f6, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 20px; }
        .breadcrumb { margin-bottom: 30px; color: var(--text-light); text-decoration: none; }
        .breadcrumb a { color: var(--tech-primary); text-decoration: none; }
        .breadcrumb a:hover { text-decoration: underline; }
        
        .product-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 50px; align-items: start; }
        .specs-list { list-style-type: none; padding: 0; }
        .specs-list li { padding: 15px 0; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; align-items: flex-start; gap: 15px; color: var(--text-light); line-height: 1.6; }
        .specs-list li i { color: var(--tech-secondary); margin-top: 5px; }
        
        .price-box { background: rgba(30, 41, 59, 0.5); padding: 40px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); text-align: center; }
        .price { font-size: 3.5rem; font-weight: bold; color: white; font-family: 'Poppins', sans-serif; margin: 20px 0; }
        .subtitle { font-size: 1.1rem; color: var(--text-light); }
        
        .btn-contact { display: inline-block; background: var(--tech-primary); color: white; text-decoration: none; padding: 15px 40px; border-radius: 30px; font-weight: bold; margin-top: 20px; transition: 0.3s; width: 100%; box-sizing: border-box; }
        .btn-contact:hover { background: var(--tech-secondary); transform: translateY(-3px); box-shadow: 0 10px 20px rgba(59,130,246,0.3); }
        
        @media(max-width: 768px) { .product-grid { grid-template-columns: 1fr; } }
    </style>
</head>
<body>
    <mon-menu></mon-menu>

    <div class="container">
        <nav class="breadcrumb">
            <a href="index.html"><i class="fa-solid fa-home"></i> Accueil</a> &gt; 
            <a href="produits.html">Nos Produits</a> &gt; 
            <span>{name}</span>
        </nav>

        <div class="product-grid">
            <div class="product-details">
                <h1>{name}</h1>
                <p style="color: var(--text-light); font-size: 1.1rem; line-height: 1.8; margin-bottom: 30px;">
                    {desc}
                </p>
                <h3 style="font-size: 1.5rem; margin-bottom: 20px; color: white; font-weight: 500;">Caractéristiques Techniques</h3>
                <ul class="specs-list">
                    {specs}
                </ul>
            </div>
            
            <div class="price-side" style="position: sticky; top: 120px;">
                <div class="price-box">
                    <div id="product-subtitle" class="subtitle">Chargement des tarifs...</div>
                    <div id="product-price" class="price"><i class="fa-solid fa-spinner fa-spin"></i></div>
                    <p style="color: #64748b; font-size: 0.9rem;">TTC, montage inclus</p>
                    <a href="contact.html" class="btn-contact"><i class="fa-solid fa-envelope"></i> Nous Contacter</a>
                </div>
            </div>
        </div>
    </div>

    <mon-footer></mon-footer>
    <script src="menu.js"></script>
    <script src="footer.js"></script>
    <script src="pricing.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', async () => {
            const allPrices = await getPrices();
            const p = allPrices.find(x => x.name.toLowerCase().includes('{search_name}'));
            if (p) {
                let prefixHtml = p.prefix ? \`<span style="font-size: 1.5rem; color: #94a3b8; font-weight: 400;">\${p.prefix} </span>\` : '';
                document.getElementById('product-price').innerHTML = prefixHtml + p.price + \` <span style="font-size: 2rem;">\${p.suffix}</span>\`;
                if(p.subtitle) document.getElementById('product-subtitle').innerHTML = p.subtitle;
            } else {
                document.getElementById('product-subtitle').innerHTML = "Tarif indisponible";
                document.getElementById('product-price').innerHTML = "- €";
            }
        });
    </script>
</body>
</html>`;

function makeSpecLi(text) {
    let icon = "fa-check";
    let l_text = text.toLowerCase();
    if (l_text.includes("processeur")) icon = "fa-microchip";
    else if (l_text.includes("mémoire")) icon = "fa-memory";
    else if (l_text.includes("ssd") || l_text.includes("disque")) icon = "fa-hard-drive";
    else if (l_text.includes("logiciel") || l_text.includes("windows")) icon = "fa-brands fa-windows";
    else if (l_text.includes("clavier")) icon = "fa-keyboard";
    else if (l_text.includes("ecran")) icon = "fa-desktop";
    else if (l_text.includes("sons") || l_text.includes("hdmi") || l_text.includes("usb")) icon = "fa-plug";
    else if (l_text.includes("installation")) icon = "fa-gears";
    else if (l_text.includes("garantie")) icon = "fa-shield-halved";
    else if (l_text.includes("vidéo") || l_text.includes("geforce")) icon = "fa-gamepad";
    return `<li><i class="fa-solid ${icon}"></i> <span>${text}</span></li>`;
}

const products = [
    {
        filename: "internet-station.html",
        name: "Internet Station",
        search_name: "internet station",
        desc: "Adapté pour une utilisation internet et bureautique, Internet Station est la solution idéale pour les professionnels et les particuliers qui cherchent une utilisation simple, rapide et pratique.",
        specs: [
            "Processeur Intel Alder Lake 2+4 coeurs G7400 à 3.7 Ghz LGA1700 6Mo (UHD710)",
            "Mémoire 8Go DDR4 Kingston à 3200 Mhz Fury Black",
            "SSD M.2 PCIe4x4 Kingston 500Go NVMe 3.5Go/s-2.1Go/s",
            "Logiciel Microsoft Windows 11 64bit",
            "Clavier et Souris Logitech sans fils et optique Desktop MK295 Black",
            "Ecran Iiyama Full HD 23\" IPS USB Multimédia, pied règlable / pivotable",
            "Installation Complète des logiciels avec activations, mise à jours et optimisations",
            "Sons HD 5.1, HDMI, DP, 8 USB 3.2 et 2.0, 1 PCIex16, PCIex1, M.2, 1Gb Lan",
            "Garantie matériel et main d'œuvre 1 an inclus"
        ]
    },
    {
        filename: "familiale-station.html",
        name: "Familiale Station",
        search_name: "familial",
        desc: "Adapté pour une utilisation familiale et bureautique, Familiale Station est la solution idéale pour les particuliers qui cherchent une utilisation simple, rapide et pratique.",
        specs: [
            "Processeur Intel Raptor Lake R 4+8 coeurs i3 14100 à 4.70 Ghz LGA1700 12Mo (UHD 730)",
            "Mémoire 8Go DDR4 Kingston à 3200 Mhz Fury Black",
            "SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s",
            "Logiciel Microsoft Windows 11 64bit",
            "Clavier et Souris Logitech sans fils et optique Desktop MK295 Black",
            "Ecran Iiyama Full HD 23\" IPS USB Multimédia pied règlable / pivotable",
            "Installation Complète des logiciels avec activations, mise à jours et optimisations",
            "Sons HD 5.1, HDMI, DP, 8 USB 3.2 et 2.0, 1 PCIex16, PCIex1, 2xM.2, 2.5Gb Lan",
            "Garantie matériel et main d'œuvre 1 an inclus"
        ]
    },
    {
        filename: "pro-station.html",
        name: "Pro Station",
        search_name: "pro station",
        desc: "Adapté pour une utilisation professionnelle, Pro Station est à la fois puissant et sécurisé. Conçu pour pouvoir être utilisé 24h/24h.",
        specs: [
            "Processeur Intel Raptor Lake R 4+8 coeurs i3 14100 à 4.70 Ghz LGA1700 12Mo (UHD 730)",
            "Mémoire 16Go DDR4 Kingston à 3200 Mhz Fury Black (Dual Performance)",
            "SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s",
            "Logiciel Microsoft Windows 11 Professionel 64bit",
            "Clavier et Souris Logitech sans fils et optique Desktop MK295 Black",
            "Ecran Iiyama Full HD 27\" IPS USB Multimédia, pied règlable / pivotable",
            "Installation Complète des logiciels avec activations, mise à jours et optimisations",
            "Sons HD 5.1, HDMI, DP, 8 USB 3.2 et 2.0, 1 PCIex16, PCIex1, 2xM.2, 2.5Gb Lan",
            "Garantie matériel et main d'œuvre 1 an inclus"
        ]
    },
    {
        filename: "multimedia-station.html",
        name: "Multimedia Station",
        search_name: "multimedia station",
        desc: "Adapté pour une utilisation internet, bureautique, PAO, VAO, SAO. Le Multimédia Station est la solution pour tous les créateurs de dessins, de retouche d'images, de montage vidéos ou de sons.",
        specs: [
            "Processeur Intel Raptor Lake R 14+20 coeurs i5 14500 à 5.0Ghz LGA1700 24Mo (UHD 770)",
            "Mémoire 16Go DDR4 Kingston à 3200 Mhz Fury Black (Dual Performance)",
            "SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s",
            "Logiciel Microsoft Windows 11 64bit",
            "Clavier et Souris Logitech sans fils et optique Desktop MK295 Black",
            "Ecran Iiyama Full HD 27\" IPS USB Multimédia, pied règlable / pivotable",
            "Installation Complète des logiciels avec activations, mise à jours et optimisations",
            "Sons HD 5.1, 2xHDMI, 2xDP, 8xUSB 3.2 et 2.0, 1xPCIex16, PCIex1, 2xM2, 2.5Gb Lan, Wifi 6E",
            "Garantie matériel et main d'œuvre 1 an inclus"
        ]
    },
    {
        filename: "gamer-station.html",
        name: "Gamer Station",
        search_name: "gamer station",
        desc: "Adapté pour une utilisation Gaming, Gamer Station est la solution pour tous les joueurs. Grâce à sa puissante graphique profitez des meilleures performances sur les derniers jeux et préparez vous sereinement pour les jeux de demain.",
        specs: [
            "Processeur Intel Raptor Lake R 10+16 coeurs i5 14400F à 4.70 Ghz LGA1700 20Mo",
            "Mémoire 16Go DDR4 Kingston à 3200 Mhz Fury Black (Dual Performance)",
            "SSD M.2 PCIe4x4 Kingston 1To NVMe 3.5Go/s-2.1Go/s",
            "Carte vidéo PCI-E Gigabyte Nvidia Geforce RTX 4060 8Go GDRR6X OC",
            "Logiciel Microsoft Windows 11 64bit",
            "Clavier et Souris Logitech sans fils et optique Desktop MK295 Black",
            "Ecran Iiyama Gamer Full HD 27\" F-IPS 165Hz USB Multimédia, pied règlable / pivotable",
            "Installation Complète des logiciels avec activations, mise à jours et optimisations",
            "Sons HD 5.1, 2xHDMI, 2xDP, 8xUSB 3.2 et 2.0, 1xPCIex16, PCIex1, 2xM2, 2.5Gb Lan, Wifi 6E",
            "Garantie matériel et main d'œuvre 1 an inclus"
        ]
    },
    {
        filename: "xtrem-station.html",
        name: "Xtrem Station",
        search_name: "xtrem station",
        desc: "Clinitech PC met à votre disposition, avec le Xtreme Station, un ordinateur aux caractéristiques prodigieuses, apte à répondre à tous vos besoins en matière d'informatique, de divertissements et de jeux.",
        specs: [
            "Processeur Intel Raptor Lake R 20+28 coeurs i7 14700F à 5.60 Ghz LGA1700 33Mo",
            "Mémoire 32Go DDR5 Corsair à 6000 Mhz RGB (Dual Performance)",
            "SSD M.2 PCIe4x4 Kingston 2To NVMe 3.5Go/s-2.8Go/s",
            "Carte vidéo PCI-E Gigabyte Nvidia Geforce RTX 4070 Super 8Go GDRR6X OC",
            "Logiciel Microsoft Windows 11 64bit",
            "Clavier et Souris Logitech sans fils et optique Desktop MK295 Black",
            "Ecran Iiyama Gamer WQHD 32\" 144Hz Incurvé Multimédia Pied Règlable",
            "Installation Complète des logiciels avec activations, mise à jours et optimisations",
            "Sons HD 5.1, 2xHDMI, 2xDP, 8xUSB 3.2 et 2.0, 1xPCIex16, PCIex1, 2xM2, 2.5Gb Lan, Wifi 6E",
            "Garantie matériel et main d'œuvre 1 an inclus"
        ]
    },
    {
        filename: "ultimate-station.html",
        name: "Ultimate Station",
        search_name: "ultimate station",
        desc: "Avec Ultimate Station, vous êtes tout simplement au sommet de l'échelle de la puissance rêvée en matière d’informatique. Gamers, laissez-vous surprendre par la puissance graphique grâce à son système graphique unique.",
        specs: [
            "Processeur Intel Raptor Lake R 24+32 coeurs i9 14900KF à 6.0Ghz LGA1700 36Mo",
            "Mémoire 64Go DDR5 Corsair à 6000 Mhz RGB (Quad Performance)",
            "SSD M.2 PCIe4x4 Kingston 4To NVMe 7Go/s-7Go/s",
            "Carte vidéo PCI-E Gigabyte Nvidia Geforce RTX 4090 24Go GDRR6X OC",
            "Logiciel Microsoft Windows 11 64bit",
            "Clavier et Souris Logitech sans fils et optique Desktop MK295 Black",
            "Ecran Iiyama Gamer 4K 28\" 150Hz F-IPS Multimédia Pied Règlable",
            "Installation Complète des logiciels avec activations, mise à jours et optimisations",
            "Sons HD 5.1, 2xHDMI, 2xDP, 8 USB 3.2 et 2.0, 1xPCIex16, 2xPCIex1, 2xM2, 5Gb Lan, Wifi 6E",
            "Garantie matériel et main d'œuvre 1 an inclus"
        ]
    }
];

const BASE_DIR = "c:\\Users\\natha\\Documents\\SITE CLINITECHPC";

products.forEach(p => {
    let specs_html = p.specs.map(makeSpecLi).join("\n                    ");
    let html_content = template
        .replace(/{name}/g, p.name)
        .replace(/{desc}/g, p.desc)
        .replace(/{specs}/g, specs_html)
        .replace(/{search_name}/g, p.search_name);
        
    fs.writeFileSync(path.join(BASE_DIR, p.filename), html_content, "utf-8");
    console.log("Generated " + p.filename);
});
