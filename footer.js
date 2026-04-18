class MonFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <style>
                footer {
                    background: #080c17;
                    padding: 60px 50px;
                    color: white;
                    display: flex;
                    justify-content: space-around;
                    flex-wrap: wrap;
                    gap: 40px;
                    font-family: 'Inter', sans-serif;
                }
                .footer-col h3 { color: white; margin-bottom: 20px; font-size: 1.25rem; font-family: 'Poppins', sans-serif; }
                .footer-col p { font-size: 1rem; margin-bottom: 10px; color: #d1d5db; }
                .footer-col span { color: #3b82f6; font-weight: 600; }
                .legal {
                    width: 100%;
                    text-align: center;
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #374151;
                    font-size: 0.875rem;
                    color: #9ca3af;
                }
                .legal a { color: #9ca3af; text-decoration: none; transition: 0.3s; }
                .legal a:hover { color: #3b82f6; }
                
                /* --- RESPONSIVE FOOTER --- */
                @media (max-width: 768px) {
                    footer { padding: 40px 20px; flex-direction: column; text-align: center; }
                    .footer-col { min-width: 100% !important; }
                }

                /* --- BANDEAU COOKIES RGPD --- */
                #cookie-banner {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    background: rgba(11, 17, 32, 0.95);
                    backdrop-filter: blur(15px);
                    color: #f8fafc;
                    padding: 20px 50px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    z-index: 9999;
                    box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.4);
                    border-top: 1px solid #1e293b;
                    font-family: 'Inter', sans-serif;
                    box-sizing: border-box;
                    transform: translateY(100%);
                    transition: transform 0.5s ease-out;
                }
                #cookie-banner.show {
                    transform: translateY(0);
                }
                #cookie-banner p {
                    margin: 0;
                    font-size: 0.95rem;
                    line-height: 1.5;
                    max-width: 800px;
                }
                #cookie-banner a {
                    color: #3b82f6;
                    text-decoration: underline;
                }
                .cookie-buttons {
                    display: flex;
                    gap: 15px;
                    flex-shrink: 0;
                }
                .btn-cookie-accept {
                    background: #3b82f6;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: 0.3s;
                }
                .btn-cookie-accept:hover {
                    background: #2563eb;
                }
                .btn-cookie-refuse {
                    background: transparent;
                    color: #94a3b8;
                    border: 1px solid #475569;
                    padding: 10px 20px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: 0.3s;
                }
                .btn-cookie-refuse:hover {
                    background: #1e293b;
                    color: white;
                }
                
                @media (max-width: 768px) {
                    #cookie-banner {
                        flex-direction: column;
                        text-align: center;
                        gap: 20px;
                        padding: 20px;
                    }
                    .cookie-buttons {
                        width: 100%;
                        justify-content: center;
                    }
                }

                /* --- FLOATING CONTACT BUTTON --- */
                .floating-contact-btn {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    background: linear-gradient(135deg, var(--tech-primary, #3b82f6), var(--tech-secondary, #6366f1));
                    color: white;
                    width: 65px;
                    height: 65px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 1.8rem;
                    text-decoration: none;
                    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.5);
                    z-index: 9998;
                    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    animation: pulse-ring 2s infinite;
                }
                .floating-contact-btn:hover {
                    transform: scale(1.1) rotate(-5deg);
                }
                @keyframes pulse-ring {
                    0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
                    70% { box-shadow: 0 0 0 20px rgba(59, 130, 246, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
                }
                @media (max-width: 768px) {
                    .floating-contact-btn {
                        bottom: 20px;
                        right: 20px;
                        width: 55px;
                        height: 55px;
                        font-size: 1.5rem;
                    }
                }
            </style>
            <footer id="contact">
                <div class="footer-col">
                    <h3>📍 Clinitech PC</h3>
                    <p>1 avenue de Villate</p>
                    <p>31860 Pins-Justaret</p>
                </div>
                <div class="footer-col">
                    <h3>🕒 Horaires</h3>
                    <p>Du Lundi au Vendredi</p>
                    <p><span>10h - 12h30</span> et <span>14h - 18h30</span></p>
                </div>
                <div class="footer-col">
                    <h3>📞 Contact</h3>
                    <p>Tel: <span>05 61 76 22 61</span></p>
                    <p>Email: contact@clinitech-pc.fr</p>
                </div>
                <div class="footer-col" style="flex: 1; min-width: 300px;">
                    <h3>🗺️ Plan d'accès</h3>
                    <iframe src="https://maps.google.com/maps?q=1%20avenue%20de%20Villate%2031860%20Pins-Justaret&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="300" style="border:0; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.4);" allowfullscreen="" loading="lazy"></iframe>
                </div>
                
                <div class="legal">
                    <p>© 2026 Clinitech PC - Tous droits réservés.</p>
                    <p>
                        <a href="mentions-legales.html">Mentions Légales</a> | 
                        <a href="politique-confidentialite.html">Politique de Confidentialité</a>
                    </p>
                </div>
            </footer>
            
            <div id="cookie-banner">
                <p>
                    🍪 <strong>Respect de votre vie privée</strong><br>
                    Nous utilisons des cookies essentiels pour assurer le bon fonctionnement du site. Avec votre consentement, nous utilisons également des cookies tiers pour analyser le trafic via Google Analytics. Vous pouvez choisir d'accepter ou de refuser. <a href="politique-confidentialite.html">En savoir plus</a>.
                </p>
                <div class="cookie-buttons">
                    <button class="btn-cookie-refuse" id="btn-refuse">Refuser</button>
                    <button class="btn-cookie-accept" id="btn-accept">Accepter les cookies</button>
                </div>
            </div>

            <!-- FLOATING CONTACT BUTTON -->
            <a href="tel:0561762261" class="floating-contact-btn" title="Nous appeler">
                <i class="fa-solid fa-phone-volume"></i>
            </a>
        `;

        // Logique Consentement Cookies
        const banner = this.querySelector('#cookie-banner');
        const btnAccept = this.querySelector('#btn-accept');
        const btnRefuse = this.querySelector('#btn-refuse');

        // Vérifie si un choix a déjà été fait
        const cookieChoice = localStorage.getItem('clinitech_cookie_consent');
        
        if (!cookieChoice) {
            // Afficher le bandeau après un léger délai pour que la page charge d'abord
            setTimeout(() => {
                banner.classList.add('show');
            }, 1000);
        } else if (cookieChoice === 'accepted') {
            this.loadAnalytics();
        }

        btnAccept.addEventListener('click', () => {
            localStorage.setItem('clinitech_cookie_consent', 'accepted');
            banner.classList.remove('show');
            this.loadAnalytics();
        });

        btnRefuse.addEventListener('click', () => {
            localStorage.setItem('clinitech_cookie_consent', 'refused');
            banner.classList.remove('show');
        });
    }

    loadAnalytics() {
        // C'est ici que le client injectera la balise gtag() de Google Analytics
        // Ex:
        // const script = document.createElement('script');
        // script.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX';
        // document.head.appendChild(script);
        console.log("Cookies analytiques activés.");
    }
}
customElements.define('mon-footer', MonFooter);