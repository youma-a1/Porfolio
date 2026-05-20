// ============================================
// MENU TOGGLE FOR MOBILE
// ============================================
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']')?.classList.add('active');
            });
        }
    });
    let header = document.querySelector('.header');
    if (header) header.classList.toggle('sticky', window.scrollY > 100);
    if (menuIcon && navbar) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
};

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -100px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.home-content, .home-img, .timeline-item, .services-box, .testimonial-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s ease-in-out';
        observer.observe(el);
    });
});

// ============================================
// CONTACT FORM
// ============================================
const contactForm = document.querySelector('.contact form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Merci pour votre message ! Je vous répondrai très prochainement.');
        this.reset();
    });
}

// ============================================
// SMOOTH SCROLL ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (menuIcon && navbar) {
                menuIcon.classList.remove('bx-x');
                navbar.classList.remove('active');
            }
        }
    });
});

// ============================================
// SERVICES HOVER
// ============================================
document.querySelectorAll('.services-box').forEach(box => {
    box.addEventListener('mouseenter', function() { this.style.transform = 'scale(1.05) translateY(-10px)'; });
    box.addEventListener('mouseleave', function() { this.style.transform = 'scale(1) translateY(0)'; });
});

// ============================================
// TIMELINE ANIMATION
// ============================================
document.querySelectorAll('.timeline-item').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`;
});

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// BUTTON RIPPLE
// ============================================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `.btn{position:relative;overflow:hidden}.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,0.6);transform:scale(0);animation:ripple-animation 0.6s ease-out}@keyframes ripple-animation{to{transform:scale(4);opacity:0}}`;
document.head.appendChild(rippleStyle);

// ============================================
// RSS FEED EN TEMPS REEL — Google News via rss2json
// ============================================
(function () {

    // 3 recherches Google News sur la voiture autonome (en français)
    const FEEDS = [
        { url: 'https://news.google.com/rss/search?q=voiture+autonome&hl=fr&gl=FR&ceid=FR:fr', source: 'Google News' },
        { url: 'https://news.google.com/rss/search?q=Tesla+conduite+autonome&hl=fr&gl=FR&ceid=FR:fr', source: 'Google News' },
        { url: 'https://news.google.com/rss/search?q=Waymo+robotaxi&hl=fr&gl=FR&ceid=FR:fr', source: 'Google News' },
    ];

    const PROXY = 'https://api.rss2json.com/v1/api.json?rss_url=';

    // Fallback si l'API est indisponible
    const FALLBACK = [
        { title: "Tesla Cybercab : le robotaxi sans volant confirmé pour fin 2025", link: "https://techcrunch.com/category/transportation/", source: "TechCrunch" },
        { title: "Waymo franchit le cap des 200 000 trajets hebdomadaires", link: "https://www.theverge.com/transportation", source: "The Verge" },
        { title: "BMW Neue Klasse : IA embarquée et mise à jour OTA de série", link: "https://spectrum.ieee.org/transportation", source: "IEEE Spectrum" },
        { title: "LiDAR vs caméra : le grand débat des capteurs autonomes en 2025", link: "https://techcrunch.com/category/transportation/", source: "TechCrunch" },
        { title: "Niveau 4 : la Chine autorise la conduite autonome sur voies publiques", link: "https://www.theverge.com/transportation", source: "The Verge" },
        { title: "Nvidia DRIVE Thor : la puce qui propulse la prochaine gen de véhicules", link: "https://venturebeat.com/category/ai/", source: "VentureBeat AI" },
        { title: "Mobileye lance son système de conduite autonome niveau 3 en Europe", link: "https://spectrum.ieee.org/transportation", source: "IEEE Spectrum" },
        { title: "Apple Car abandonné : que devient l'équipe IA de 2 000 ingénieurs ?", link: "https://techcrunch.com/category/transportation/", source: "TechCrunch" },
    ];

    function escapeHtml(s) {
        return (s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function buildTicker(items) {
        const ticker = document.getElementById('rss-ticker');
        if (!ticker) return;
        const all = [...items, ...items];
        ticker.innerHTML = all.map(item =>
            `<a class="rss-ticker-item" href="${item.link}" target="_blank" rel="noopener">
                <span class="rss-ticker-source">${item.source}</span>
                <span class="rss-ticker-dot">●</span>
                <span>${escapeHtml(item.title)}</span>
            </a>`
        ).join('');
        ticker.style.animationDuration = Math.max(30, items.length * 5) + 's';
    }

    function buildList(items) {
        const container = document.getElementById('rss-container');
        if (!container) return;
        container.innerHTML = items.slice(0, 10).map(item =>
            `<a class="rss-item" href="${item.link}" target="_blank" rel="noopener">
                <div class="rss-dot"></div>
                <div class="rss-item-content">
                    <div class="rss-item-title">${escapeHtml(item.title)}</div>
                    <div class="rss-item-meta"><span class="rss-item-source">${item.source}</span></div>
                </div>
                <i class='bx bx-link-external' style="color:#666;font-size:1.8rem;flex-shrink:0;margin-top:0.3rem;"></i>
            </a>`
        ).join('');
    }

    async function fetchOneFeed(feedObj) {
        const url = PROXY + encodeURIComponent(feedObj.url) + '&count=10';
        const res = await fetch(url);
        const data = await res.json();
        if (data.status !== 'ok' || !data.items?.length) throw new Error('vide');
        return data.items.map(item => ({
            title: item.title,
            link: item.link,
            source: feedObj.source
        }));
    }

    async function loadFeeds() {
        const container = document.getElementById('rss-container');
        if (container) container.innerHTML = '<div class="rss-loading"><div class="rss-spinner"></div><span>Chargement des actualités en temps réel...</span></div>';

        try {
            const results = await Promise.allSettled(FEEDS.map(fetchOneFeed));
            let allItems = [];
            results.forEach(r => {
                if (r.status === 'fulfilled') allItems = allItems.concat(r.value);
            });

            if (allItems.length === 0) throw new Error('aucun article reçu');

            // Mélanger pour varier
            allItems.sort(() => Math.random() - 0.5);
            buildTicker(allItems);
            buildList(allItems);

        } catch (err) {
            console.warn('Flux RSS indisponible, fallback activé:', err);
            buildTicker(FALLBACK);
            buildList(FALLBACK);
        }
    }

    function initControls() {
        const ticker = document.getElementById('rss-ticker');
        const pauseBtn = document.getElementById('rss-pause-btn');
        const refreshBtn = document.getElementById('rss-refresh-btn');
        let paused = false;

        if (pauseBtn && ticker) {
            pauseBtn.addEventListener('click', () => {
                paused = !paused;
                ticker.style.animationPlayState = paused ? 'paused' : 'running';
                pauseBtn.textContent = paused ? '▶️' : '⏸';
            });
        }
        if (refreshBtn) {
            refreshBtn.addEventListener('click', loadFeeds);
        }
    }

    // Lancement immédiat
    loadFeeds();
    initControls();

    // Actualisation automatique toutes les 5 minutes
    setInterval(loadFeeds, 5 * 60 * 1000);

})();

console.log('%c👋 Welcome to my Portfolio! ', 'background: #00ffee; color: #000; font-size: 20px; padding: 10px;');