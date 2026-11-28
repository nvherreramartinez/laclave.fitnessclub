document.addEventListener('DOMContentLoaded', () => {
    // Referencias
    const welcomeScreen = document.getElementById('welcomeScreen');
    const enterButton = document.getElementById('enterButton');
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookies');
    const configBtn = document.getElementById('configCookies');
    const openSettings = document.getElementById('open-cookie-settings');
    const cookieModal = document.getElementById('cookieModal');
    const closeModal = document.getElementById('closeCookieModal');
    const saveSettings = document.getElementById('saveCookieSettings');
    const analyticsCheckbox = document.getElementById('analyticsCookies');
    const adsCheckbox = document.getElementById('adsCookies');
    const today = new Date().toISOString().split('T')[0];
    const lastVisit = localStorage.getItem('lastVisitDate');

    // ── Welcome screen ──
    if (lastVisit !== today) {
        welcomeScreen.classList.remove('hidden');
    } else {
        welcomeScreen.classList.add('hidden');
        showCookieBanner();
    }

    enterButton?.addEventListener('click', () => {
        welcomeScreen.classList.add('hidden');
        localStorage.setItem('lastVisitDate', today);
        showCookieBanner();
    });

    // ── Cookie banner ──
    function showCookieBanner() {
        if (!localStorage.getItem('cookiesAccepted')) {
            cookieBanner.classList.add('show');
        }
    }

    acceptBtn?.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'all');
        cookieBanner.classList.remove('show');
    });

    openSettings?.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('cookiesAccepted');
        cookieBanner.classList.add('show');
    });

    // ── Modal de configuración de cookies ──
    configBtn?.addEventListener('click', () => {
        cookieModal?.classList.remove('hidden');
    });

    closeModal?.addEventListener('click', () => {
        cookieModal?.classList.add('hidden');
    });

    saveSettings?.addEventListener('click', () => {
        const analytics = analyticsCheckbox?.checked ?? false;
        const ads = adsCheckbox?.checked ?? false;
        localStorage.setItem('cookiesAccepted', JSON.stringify({ analytics, ads }));
        cookieModal?.classList.add('hidden');
        cookieBanner.classList.remove('show');
    });
});
