document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    if (header && !document.getElementById('theme-toggle')) {
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'theme-toggle';
        toggleBtn.className = 'theme-toggle-pill';
        toggleBtn.setAttribute('aria-label', 'Activer le mode sombre');
        
        toggleBtn.innerHTML = `
            <span class="theme-toggle-handle">
                <svg class="sun-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
                <svg class="moon-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display: none;">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
            </span>
        `;
        
        header.appendChild(toggleBtn);

        // Initialiser l'état visuel du bouton selon l'attribut actuel
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        updateToggleState(currentTheme);

        toggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme') || 'light';
            let newTheme = theme === 'dark' ? 'light' : 'dark';
            
            if (document.startViewTransition) {
                document.startViewTransition(() => {
                    document.documentElement.setAttribute('data-theme', newTheme);
                    localStorage.setItem('theme', newTheme);
                    updateToggleState(newTheme);
                });
            } else {
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
                updateToggleState(newTheme);
            }
        });
    }

    function updateToggleState(theme) {
        const btn = document.getElementById('theme-toggle');
        const sunIcon = document.querySelector('.sun-icon');
        const moonIcon = document.querySelector('.moon-icon');
        if (!btn || !sunIcon || !moonIcon) return;
        
        if (theme === 'dark') {
            btn.classList.add('dark-active');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            btn.classList.remove('dark-active');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    }
});

// ==========================================
// FONCTIONNALITÉS PREMIUM (UX)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Ajout de la barre de progression au DOM
    const progressBar = document.createElement('div');
    progressBar.id = 'reading-progress';
    document.body.prepend(progressBar);

    // 2. Ajout du bouton "Retour en haut" au DOM
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Retour en haut');
    backToTopBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
    `;
    document.body.appendChild(backToTopBtn);

    // 3. Logique du scroll (Barre de progression & Bouton Retour en haut)
    window.addEventListener('scroll', () => {
        // Calcul pour la barre de progression
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        
        // Sécurité si la page est trop courte pour scroller
        if (scrollHeight > 0) {
            progressBar.style.width = scrollPercentage + '%';
        }

        // Affichage du bouton retour en haut (après 300px de scroll)
        if (scrollTop > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // 4. Action du clic sur le bouton retour en haut
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
