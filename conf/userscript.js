(() => {
    const key = 'dokuwiki-sidebar-scroll';

    window.addEventListener('pagehide', () => {
        const aside = document.getElementById('dokuwiki__aside');
        if (aside) sessionStorage.setItem(key, String(aside.scrollTop));
    });

    window.addEventListener('pageshow', () => {
        const saved = sessionStorage.getItem(key);
        if (saved === null) return;

        sessionStorage.removeItem(key);
        const aside = document.getElementById('dokuwiki__aside');
        if (aside) aside.scrollTop = Number(saved);
    });
})(); 
