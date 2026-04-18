const customerReviews = [
    {
        name: "Stan vidal",
        avatar: "https://lh3.googleusercontent.com/a/ACg8ocJQ_pb71tqAwueAgqSTO6-lL7fX27wrPkLPBXW8nXf4avkcpg=s64-c-rp-mo-br100",
        text: "Très accueillant, professionnel et de bon conseil. Les tarifs sont très compétitifs notamment en tant qu'assembleur. Services SAV rapide et performant, je recommande les yeux fermés.",
        stars: 5
    },
    {
        name: "Luc Delor (WildNightingale)",
        avatar: "https://lh3.googleusercontent.com/a/ACg8ocLYxfiEi89GhRVOgmXfiNQB7EE57TNwQVjivzvd8wAbngYebw=s64-c-rp-mo-br100",
        text: "Intervention très rapide et efficace ! Mon PC qui mettait 15 minutes à s'allumer a retrouvé une seconde jeunesse. Les explications étaient claires et sans aucun jargon technique.",
        stars: 5
    },
    {
        name: "Victoria Rametti",
        avatar: "https://lh3.googleusercontent.com/a/ACg8ocKczStvX0rLIfamIwzHn-4KG_OG5fK9u0ijgD8lowdgQosz8Q=s64-c-rp-mo-br100",
        text: "Super conseil pour l'achat de mon nouveau PC. Clinitech PC m'a évité de dépenser une fortune pour des options dont je n'avais pas besoin. Matériel préparé et prêt à l'emploi.",
        stars: 5
    },
    {
        name: "jean-claude Bouges",
        avatar: "https://lh3.googleusercontent.com/a-/ALV-UjXpGIEOA7yDrkNMA5ZxAkcB3t-xqVbcmIO4ufpfrkR8GsHsvgw=s64-c-rp-mo-br100",
        text: "Excellente adresse informatique sur Pins-Justaret. Réparation de mon ordinateur portable en un temps record. On sent la passion et l'expertise, prix juste et transparent.",
        stars: 5
    },
    {
        name: "Sylvie F.",
        text: "Personne de confiance, très pro et très honnête. C'est rare de trouver un tel niveau de service aujourd'hui. Je le recommande vivement pour tous vos problèmes informatiques.",
        stars: 5
    }
];

function renderReviewsCarousel() {
    const track = document.getElementById('reviews-track');
    if (!track) return;

    track.innerHTML = '';
    
    // Pour un effet infini fluide, on duplique le contenu 3 fois
    // pour être sûr de couvrir tout l'écran en boucle
    const itemsToRender = [...customerReviews, ...customerReviews, ...customerReviews];

    itemsToRender.forEach((review) => {
        const starsHtml = "★".repeat(review.stars) + "☆".repeat(5 - review.stars);
        
        // Gérer la photo de profil ou l'initiale
        const avatarHtml = review.avatar 
            ? `<img src="${review.avatar}" alt="${review.name}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.1);">`
            : `<div style="width: 40px; height: 40px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 1.2rem;">${review.name.charAt(0)}</div>`;

        const card = document.createElement('div');
        card.className = 'testimonial-card carousel-card';
        card.innerHTML = `
            <i class="fa-solid fa-quote-right testimonial-badge"></i>
            
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px;">
                <div class="stars" style="color: #fbbf24; font-size: 1.2rem; letter-spacing: 2px;">${starsHtml}</div>
                <div class="google-badge">
                    <svg style="width:16px; height:16px; margin-right:6px;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span style="font-size: 0.85rem; font-weight: 500; color: #cbd5e1;">Avis Google</span>
                </div>
            </div>
            
            <p class="testimonial-text" style="font-size: 1.05rem; line-height: 1.6; color: rgba(255,255,255,0.85); font-style: italic; margin-bottom: 20px;">"${review.text}"</p>
            
            <div style="display: flex; align-items: center; gap: 12px; margin-top: auto;">
                ${avatarHtml}
                <div class="testimonial-author" style="font-weight: 600; color: white; font-family: 'Poppins', sans-serif;">${review.name}</div>
            </div>
        `;
        track.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderReviewsCarousel();
});
