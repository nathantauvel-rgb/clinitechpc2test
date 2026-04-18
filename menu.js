class MonMenu extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <style>
                .custom-nav {
                    position: fixed; top: 0; left: 0; width: 100%;
                    display: flex; justify-content: space-between; align-items: center;
                    padding: 20px 50px;
                    background: rgba(11, 17, 32, 0.95);
                    backdrop-filter: blur(10px);
                    z-index: 1000;
                    border-bottom: 1px solid #1e293b;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
                    font-family: 'Inter', sans-serif;
                    box-sizing: border-box;
                }
                .custom-nav .nav-logo { font-size: 1.8rem; font-weight: 700; color: #f8fafc; text-transform: uppercase; letter-spacing: 1px; font-family: 'Poppins', sans-serif; }
                .custom-nav .nav-links { display: flex; list-style: none; gap: 25px; margin: 0; padding: 0; }
                .custom-nav .nav-links a { color: #94a3b8; text-decoration: none; font-size: 1rem; font-weight: 500; text-transform: uppercase; transition: 0.3s; position: relative; }
                .custom-nav .nav-links a:hover { color: #3b82f6; }
                .custom-nav .nav-links a::after { content: ''; position: absolute; width: 0%; height: 2px; bottom: -5px; left: 0; background-color: #3b82f6; transition: 0.3s; }
                .custom-nav .nav-links a:hover::after { width: 100%; }
                .custom-nav .btn-call { background: transparent; color: #3b82f6; border: 2px solid #3b82f6; padding: 10px 20px; font-size: 1rem; font-family: 'Poppins', sans-serif; font-weight: 600; border-radius: 6px; cursor: pointer; transition: 0.3s; }
                .custom-nav .btn-call:hover { background: #3b82f6; color: white; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2); }
                .custom-nav .btn-devis { background: linear-gradient(90deg, #3b82f6, #6366f1); color: white; border: none; padding: 10px 20px; font-size: 0.9rem; font-family: 'Poppins', sans-serif; font-weight: 600; text-transform: uppercase; border-radius: 6px; cursor: pointer; transition: 0.3s; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2); text-decoration: none; }
                .custom-nav .btn-devis:hover { box-shadow: 0 6px 16px rgba(59, 130, 246, 0.3); transform: translateY(-2px); }
                
                /* --- MENU MOBILE --- */
                .hamburger { display: none; }
                .mobile-only { display: none; }
                @media (max-width: 900px) {
                    .custom-nav { padding: 15px 20px; }
                    .custom-nav .nav-logo { font-size: 1.4rem; }
                    .desktop-only { display: none !important; }
                    .mobile-only { display: block; margin-top: 20px; }
                    .hamburger { display: flex; flex-direction: column; cursor: pointer; gap: 5px; z-index: 1001; }
                    .hamburger span { width: 25px; height: 3px; background: white; transition: 0.3s; border-radius: 3px; }
                    .custom-nav .nav-links {
                        position: fixed; top: 0; right: -100%; width: 250px; height: 100vh;
                        background: #080c17; flex-direction: column; align-items: center; justify-content: center;
                        transition: 0.4s ease-in-out; box-shadow: -5px 0 15px rgba(0,0,0,0.5);
                    }
                    .custom-nav .nav-links.active { right: 0; }
                    .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 6px); }
                    .hamburger.active span:nth-child(2) { opacity: 0; }
                    .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -6px); }
                }
            </style>
            <nav class="custom-nav">
                <a href="index.html#accueil" class="nav-logo" style="text-decoration: none;">Clinitech<span style="color: #3b82f6;">P</span><span style="color: #ef4444;">C</span></a>
                <ul class="nav-links">
                    <li><a href="index.html#accueil">Accueil</a></li>
                    <li><a href="index.html#services">Services</a></li>
                    <li><a href="produits.html">Produits</a></li>
                    <li><a href="assistance-particuliers.html">Particuliers</a></li>
                    <li><a href="assistance-professionnels.html">Professionnels</a></li>
                    <li><a href="index.html#devis">Contact</a></li>
                    <li class="mobile-only"><a href="index.html#devis" class="btn-devis">Devis en ligne</a></li>
                </ul>
                <div style="display: flex; gap: 15px; align-items: center;">
                    <button class="btn-call">05 61 76 22 61</button>
                    <a href="index.html#devis" class="btn-devis desktop-only">Devis en ligne</a>
                    <div class="hamburger"><span></span><span></span><span></span></div>
                </div>
            </nav>
        `;

        // Logique du menu burger
        const hamburger = this.querySelector('.hamburger');
        const navLinks = this.querySelector('.nav-links');
        if(hamburger && navLinks) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navLinks.classList.toggle('active');
            });
            this.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });
        }
    }
}
customElements.define('mon-menu', MonMenu);