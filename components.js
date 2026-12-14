/* ============================================================
   VEDASETU — Pooja & Priest Booking Platform
   Shared Navigation, Footer, Theme/RTL, Icons & Interactive UI
   ============================================================ */

(function initImmediatePreferences() {
    try {
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        if (!window.location.hash) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
        const savedDark = localStorage.getItem('vs-dark');
        if (savedDark === '1') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        const savedRtl = localStorage.getItem('vs-rtl');
        if (savedRtl === '1') {
            document.documentElement.setAttribute('dir', 'rtl');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
        }
    } catch (e) {}
})();

/* ---- Brand Logo SVG (Kalash & Sacred Arch, 38x38) ---- */
const LOGO_SVG = `<svg width="38" height="38" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="64" height="64" rx="14" fill="#7A1C24"/>
  <path d="M16 48V28C16 19.163 23.163 12 32 12C40.837 12 48 19.163 48 28V48" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
  <path d="M32 19C32 19 37 24.5 37 28.5C37 31.261 34.761 33.5 32 33.5C29.239 33.5 27 31.261 27 28.5C27 24.5 32 19 32 19Z" fill="#D97706"/>
  <path d="M23 39C23 36.239 27.029 35 32 35C36.971 35 41 36.239 41 39C41 44.5 37.5 49 32 49C26.5 49 23 44.5 23 39Z" stroke="#FFFFFF" stroke-width="2.6"/>
  <line x1="20" y1="51" x2="44" y2="51" stroke="#D97706" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

/* ---- Monochrome UI Icons (Font Awesome primary, SVG fallback for auth pages) ---- */
const FA_ICONS = {
    sun: `<i class="fa-solid fa-sun" aria-hidden="true"></i>`,
    moon: `<i class="fa-solid fa-moon" aria-hidden="true"></i>`,
    rtl: `<i class="fa-solid fa-right-left" aria-hidden="true"></i>`,
    menu: `<i class="fa-solid fa-bars" aria-hidden="true"></i>`,
    close: `<i class="fa-solid fa-xmark" aria-hidden="true"></i>`,
    chevronUp: `<i class="fa-solid fa-chevron-up" aria-hidden="true"></i>`,
    eye: `<i class="fa-solid fa-eye" aria-hidden="true"></i>`,
    eyeOff: `<i class="fa-solid fa-eye-slash" aria-hidden="true"></i>`,
    facebook: `<i class="fa-brands fa-facebook-f" aria-hidden="true"></i>`,
    instagram: `<i class="fa-brands fa-instagram" aria-hidden="true"></i>`,
    youtube: `<i class="fa-brands fa-youtube" aria-hidden="true"></i>`,
    mail: `<i class="fa-solid fa-envelope" aria-hidden="true"></i>`,
};

const LUCIDE = {
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    rtl: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>`,
    menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    chevronUp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>`,
    eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`,
    facebook: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    instagram: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
    youtube: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>`,
    mail: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
};

function getIcons() {
    const hasFA = !!document.querySelector('link[href*="font-awesome"], link[href*="fontawesome"]');
    return hasFA ? FA_ICONS : LUCIDE;
}

function getCurrentPage() {
    const raw = window.location.pathname.split('/').pop();
    return raw || 'index.html';
}

/* ---- Shared Navbar (Order: Links ... Dashboard is LAST link; Max 2 CTAs: 1 Secondary, 1 Primary) ---- */
function renderNavbar() {
    const page = getCurrentPage();
    const links = [
        { href: 'index.html', label: 'Home' },
        { href: 'home2.html', label: 'Home 2' },
        { href: 'about.html', label: 'About' },
        { href: 'services.html', label: 'Pooja Services' },
        { href: 'priests.html', label: 'Priests' },
        { href: 'pricing.html', label: 'Pricing' },
        { href: 'contact.html', label: 'Contact' },
    ];

    const isDark = document.documentElement.classList.contains('dark');
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
    const icons = getIcons();

    const desktopLinks = links.map(l => {
        const active = page === l.href || (page === '' && l.href === 'index.html');
        return `<a href="${l.href}" class="nav-link ${active ? 'active' : ''}">${l.label}</a>`;
    }).join('');

    const mobileLinks = links.map(l => {
        const active = page === l.href || (page === '' && l.href === 'index.html');
        return `<a href="${l.href}" class="mob-link ${active ? 'active' : ''}">${l.label}</a>`;
    }).join('');

    const html = `
    <header class="navbar" id="navbar">
        <div class="nav-inner">
            <a href="index.html" class="nav-logo" aria-label="VedaSetu Home">
                ${LOGO_SVG}
                <div class="nav-logo-text">
                    <span class="brand-top">Pooja &amp; Priest Booking</span>
                    <span class="brand-bottom">VedaSetu</span>
                </div>
            </a>

            <nav class="nav-links" aria-label="Main navigation">
                ${desktopLinks}
            </nav>

            <div class="nav-actions">
                <button type="button" class="nav-icon-btn" id="darkToggleNav" onclick="toggleDark()" aria-label="${isDark ? 'Switch to light mode' : 'Switch to dark mode'}" title="${isDark ? 'Light Mode' : 'Dark Mode'}">
                    <span class="theme-icon-wrap">${isDark ? icons.sun : icons.moon}</span>
                </button>
                <button type="button" class="nav-icon-btn" id="rtlToggleNav" onclick="toggleRTL()" aria-label="${isRTL ? 'Switch to LTR layout' : 'Switch to RTL layout'}" title="${isRTL ? 'Switch to LTR' : 'Switch to RTL'}">
                    <span class="rtl-icon-wrap">${icons.rtl}</span>
                </button>
                <a href="login.html" class="btn btn-secondary btn-nav">Sign In</a>
                <a href="dashboard.html" class="btn btn-primary btn-nav ${page === 'dashboard.html' ? 'active' : ''}">Dashboard</a>

                <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" onclick="toggleMobileMenu(event)" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
                    <span class="mobile-menu-icon">${icons.menu}</span>
                </button>
            </div>
        </div>

        <div class="mobile-backdrop" id="mobile-backdrop" onclick="toggleMobileMenu(event)"></div>

        <div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
            <div class="mob-links-stack">
                ${mobileLinks}
            </div>
            <div class="mob-actions">
                <a href="login.html" class="btn btn-secondary w-full">Sign In</a>
                <a href="dashboard.html" class="btn btn-primary w-full">Dashboard</a>
            </div>
            <div class="mob-toggles">
                <button type="button" class="nav-icon-btn" id="darkToggleMob" onclick="toggleDark()" aria-label="${isDark ? 'Switch to light mode' : 'Switch to dark mode'}" title="Toggle Dark Mode">
                    <span class="theme-icon-wrap">${isDark ? icons.sun : icons.moon}</span>
                </button>
                <button type="button" class="nav-icon-btn" id="rtlToggleMob" onclick="toggleRTL()" aria-label="${isRTL ? 'Switch to LTR layout' : 'Switch to RTL layout'}" title="Toggle RTL / LTR">
                    <span class="rtl-icon-wrap">${icons.rtl}</span>
                </button>
            </div>
        </div>
    </header>
    <div class="navbar-spacer"></div>`;

    const container = document.getElementById('navbar-placeholder');
    if (container) {
        container.innerHTML = html;
    } else {
        document.body.insertAdjacentHTML('afterbegin', html);
    }

    initNavbarBehavior();
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const backdrop = document.getElementById('mobile-backdrop');
    const btn = document.getElementById('mobileMenuBtn');
    const iconEl = document.querySelector('.mobile-menu-icon');
    if (menu) menu.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    if (iconEl) iconEl.innerHTML = getIcons().menu;
    if (btn) btn.setAttribute('aria-expanded', 'false');
}

function toggleMobileMenu(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const menu = document.getElementById('mobile-menu');
    const backdrop = document.getElementById('mobile-backdrop');
    const btn = document.getElementById('mobileMenuBtn');
    const iconEl = document.querySelector('.mobile-menu-icon');
    if (!menu) return;

    const isOpen = menu.classList.contains('open');
    if (isOpen) {
        closeMobileMenu();
    } else {
        menu.classList.add('open');
        if (backdrop) backdrop.classList.add('open');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        if (iconEl) iconEl.innerHTML = getIcons().close;
    }
}
window.toggleMobileMenu = toggleMobileMenu;

function initNavbarBehavior() {
    const nav = document.getElementById('navbar');
    if (nav) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 12);
        }, { passive: true });
    }

    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobileMenuBtn');

    if (menu) {
        menu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', closeMobileMenu);
        });
    }

    document.addEventListener('click', (e) => {
        if (!menu || !menu.classList.contains('open')) return;
        if (btn && (btn === e.target || btn.contains(e.target))) return;
        if (menu.contains(e.target)) return;
        closeMobileMenu();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu && menu.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024 && menu && menu.classList.contains('open')) {
            closeMobileMenu();
        }
    }, { passive: true });

    updateDarkIcons();
    updateRTLIndicators();
}

/* ---- Shared Footer (includes 404 & Coming Soon links) ---- */
function renderFooter() {
    const icons = getIcons();
    const html = `
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="index.html" class="nav-logo footer-logo" aria-label="VedaSetu Home">
                        ${LOGO_SVG}
                        <div class="nav-logo-text">
                            <span class="brand-top">Pooja &amp; Priest Booking</span>
                            <span class="brand-bottom">VedaSetu</span>
                        </div>
                    </a>
                    <p>Connecting devotee families with Pathashala-certified Vedic priests, pure temple-grade Samagri kits, and authentic Muhurat scheduling across India and worldwide.</p>
                    <div class="footer-socials">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Facebook">${icons.facebook}</a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Instagram">${icons.instagram}</a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="YouTube">${icons.youtube}</a>
                        <a href="contact.html" class="footer-social-link" aria-label="Email Us">${icons.mail}</a>
                    </div>
                </div>

                <div class="footer-col">
                    <h4 class="footer-col-title">Sacred Navigation</h4>
                    <ul class="footer-links">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="home2.html">Home 2 — Concierge</a></li>
                        <li><a href="about.html">About Lineage</a></li>
                        <li><a href="services.html">Pooja Services</a></li>
                        <li><a href="priests.html">Vedic Priests</a></li>
                        <li><a href="pricing.html">Dakshina Plans</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-col-title">Devotee Resources</h4>
                    <ul class="footer-links">
                        <li><a href="dashboard.html">Devotee Dashboard</a></li>
                        <li><a href="contact.html">Consult an Acharya</a></li>
                        <li><a href="login.html">Devotee Sign In</a></li>
                        <li><a href="signup.html">Devotee Sign Up</a></li>
                        <li><a href="coming-soon.html">Coming Soon</a></li>
                        <li><a href="404.html">404 Page</a></li>
                    </ul>
                </div>

                <div class="footer-col footer-col-newsletter">
                    <div class="footer-newsletter-card">
                        <h4 class="footer-newsletter-title">Monthly Panchang Alerts</h4>
                        <p class="footer-newsletter-desc">Receive Ekadashi, Pradosh, and seasonal Shubh Muhurat dates straight to your inbox.</p>
                        <form class="footer-newsletter-form" onsubmit="event.preventDefault(); showToast('Thank you! You are subscribed to monthly Panchang alerts.'); this.reset();">
                            <input type="email" class="footer-newsletter-input" placeholder="devotee@example.com" aria-label="Email address" required>
                            <button type="submit" class="btn btn-primary footer-newsletter-btn">Subscribe</button>
                        </form>
                    </div>
                </div>
            </div>

            <div class="footer-bottom">
                <p class="footer-copyright">&copy; ${new Date().getFullYear()} VedaSetu — Sacred Rituals &amp; Priest Booking. All rights reserved.</p>
                <div class="footer-bottom-links">
                    <a href="coming-soon.html">Panchang Calendar</a>
                    <a href="coming-soon.html">Samagri Purity Charter</a>
                    <a href="404.html">Archive Index</a>
                    <a href="tel:+918041239800">+91 80 4123 9800</a>
                </div>
            </div>
        </div>
    </footer>`;

    const container = document.getElementById('footer-placeholder');
    if (container) {
        container.innerHTML = html;
    } else {
        document.body.insertAdjacentHTML('beforeend', html);
    }
}

/* ---- Toast Notification ---- */
function showToast(message) {
    let toast = document.getElementById('vs-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'vs-toast';
        toast.className = 'vs-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3400);
}
window.showToast = showToast;

/* ---- Back To Top ---- */
function renderBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.id = 'backToTop';
    btn.innerHTML = getIcons().chevronUp;
    btn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 380);
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ---- Dark Mode Toggle ---- */
let _isDarkToggling = false;
function toggleDark() {
    if (_isDarkToggling) return;
    _isDarkToggling = true;
    setTimeout(() => { _isDarkToggling = false; }, 60);

    const isDark = document.documentElement.classList.toggle('dark');
    if (document.body) document.body.classList.toggle('dark', isDark);
    try {
        localStorage.setItem('vs-dark', isDark ? '1' : '0');
    } catch (e) {}
    updateDarkIcons();
}

function updateDarkIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    const icons = getIcons();
    document.querySelectorAll('.theme-icon-wrap').forEach(el => {
        el.innerHTML = isDark ? icons.sun : icons.moon;
    });
    document.querySelectorAll('#darkToggleNav, #darkToggleMob, .auth-dark-btn').forEach(btn => {
        btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });
}

/* ---- RTL / LTR Toggle ---- */
let _isRtlToggling = false;
function toggleRTL() {
    if (_isRtlToggling) return;
    _isRtlToggling = true;
    setTimeout(() => { _isRtlToggling = false; }, 60);

    const html = document.documentElement;
    const isRTL = html.getAttribute('dir') === 'rtl';
    const nextDir = isRTL ? 'ltr' : 'rtl';
    html.setAttribute('dir', nextDir);
    try {
        localStorage.setItem('vs-rtl', isRTL ? '0' : '1');
    } catch (e) {}
    updateRTLIndicators();
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
}

function updateRTLIndicators() {
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
    const icons = getIcons();
    document.querySelectorAll('.rtl-icon-wrap').forEach(el => {
        el.innerHTML = icons.rtl;
    });
    document.querySelectorAll('#rtlToggleNav, #rtlToggleMob, .auth-rtl-btn').forEach(btn => {
        btn.setAttribute('aria-label', isRTL ? 'Switch to Left-to-Right' : 'Switch to Right-to-Left');
        btn.setAttribute('title', isRTL ? 'Switch to LTR' : 'Switch to RTL');
        btn.classList.toggle('is-rtl-active', isRTL);
    });
}

/* ---- Password Visibility Toggle ---- */
function togglePasswordVisibility(inputId, btnEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPw = input.type === 'password';
    input.type = isPw ? 'text' : 'password';
    const wrap = btnEl ? btnEl.querySelector('.pw-icon') : null;
    if (wrap) {
        const icons = getIcons();
        wrap.innerHTML = isPw ? icons.eyeOff : icons.eye;
    }
}

/* ---- FAQ Accordion ---- */
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item.active').forEach(el => {
                el.classList.remove('active');
                const q = el.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
            });
            if (!isActive) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/* ---- Responsive Stacked Tables (Zero Mobile Sidescroll) ---- */
function initResponsiveTables() {
    const tables = document.querySelectorAll('.clean-table');
    if (!tables.length) return;

    const labelTableRows = (table) => {
        const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
        if (!headers.length) return;
        table.querySelectorAll('tbody tr').forEach(tr => {
            Array.from(tr.cells).forEach((td, idx) => {
                if (headers[idx] && !td.dataset.label) {
                    td.dataset.label = headers[idx];
                }
            });
        });
    };

    tables.forEach(table => {
        labelTableRows(table);
        const tbody = table.querySelector('tbody');
        if (tbody && 'MutationObserver' in window) {
            const obs = new MutationObserver(() => labelTableRows(table));
            obs.observe(tbody, { childList: true });
        }
    });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---- Animated Counters ---- */
function initCounters() {
    const els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseFloat(el.dataset.count);
            const decimals = parseInt(el.dataset.decimals || '0', 10);
            const suffix = el.dataset.suffix || '';
            const prefix = el.dataset.prefix || '';
            const steps = 40;
            let step = 0;
            const timer = setInterval(() => {
                step++;
                const val = (target * step) / steps;
                if (step >= steps) {
                    el.textContent = prefix + (decimals ? target.toFixed(decimals) : Math.round(target).toLocaleString()) + suffix;
                    clearInterval(timer);
                } else {
                    el.textContent = prefix + (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString()) + suffix;
                }
            }, 22);
            observer.unobserve(el);
        });
    }, { threshold: 0.25 });
    els.forEach(el => observer.observe(el));
}

/* ---- Supplemental Interactive Sections ---- */
function initSupplementalSections() {
    // 1. Home 1: 30-Min Prep Checklist
    const prepBtns = document.querySelectorAll('.prep-check-btn');
    const prepCounter = document.getElementById('prep-counter');
    const prepFill = document.getElementById('prep-bar-fill');
    if (prepBtns.length && prepCounter && prepFill) {
        const updatePrep = () => {
            const total = prepBtns.length;
            const checked = document.querySelectorAll('.prep-check-btn.checked').length;
            prepCounter.textContent = `${checked} / ${total} items ready`;
            prepFill.style.width = `${Math.round((checked / total) * 100)}%`;
        };
        prepBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const on = btn.classList.toggle('checked');
                btn.setAttribute('aria-pressed', on ? 'true' : 'false');
                updatePrep();
            });
        });
        updatePrep();
    }

    // 2. Home 2: Regional Concierge Desk Switcher
    const deskBtns = document.querySelectorAll('[data-desk-key]');
    const deskTitle = document.getElementById('deskTitle');
    const deskSummary = document.getElementById('deskSummary');
    const deskTraditions = document.getElementById('deskTraditions');
    const deskSla = document.getElementById('deskSla');
    const deskSetup = document.getElementById('deskSetup');
    const deskTimezone = document.getElementById('deskTimezone');
    const deskData = {
        india: {
            title: 'India Heritage Hubs (18 Cities)',
            summary: 'Direct in-person Acharya dispatch with sealed vacuum Samagri boxes arriving 24 hours before your Muhurat window.',
            traditions: 'Yajurveda, Agama & Smartha',
            sla: 'Kit T-24h; Priest T-30 min',
            setup: 'In-Person Home & Mandap',
            timezone: 'IST (UTC +05:30) Daily'
        },
        northamerica: {
            title: 'North America NRI Live Studio',
            summary: 'Synchronized Kashi and Chennai temple sanctuary broadcasts aligned cleanly with US Eastern & Pacific morning or evening slots.',
            traditions: 'Sanskrit & English Vidhi',
            sla: '7-Day Express Prasadam',
            setup: '4K Dual-Camera Live Feed',
            timezone: 'EST & PST Daily Windows'
        },
        emea: {
            title: 'UK, Europe & Singapore Desk',
            summary: 'Partner temple sanctuaries and resident Gurukul priests matched to weekend morning Muhurat slots across London, Frankfurt, and Singapore.',
            traditions: 'Smartha & Shukla Yajurveda',
            sla: 'Instant Sankalpa Receipt',
            setup: 'Local Visit or Live Link',
            timezone: 'GMT, CET & SGT Panchang'
        }
    };
    if (deskBtns.length && deskTitle) {
        deskBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                deskBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                const item = deskData[btn.dataset.deskKey];
                if (!item) return;
                deskTitle.textContent = item.title;
                deskSummary.textContent = item.summary;
                deskTraditions.textContent = item.traditions;
                deskSla.textContent = item.sla;
                deskSetup.textContent = item.setup;
                deskTimezone.textContent = item.timezone;
            });
        });
    }

    // 3. Services: Occasion Matrix Switcher
    const occTabs = document.querySelectorAll('[data-occasion-key]');
    const occTitle = document.getElementById('occTitle');
    const occDesc = document.getElementById('occDesc');
    const occRituals = document.getElementById('occRituals');
    const occDuration = document.getElementById('occDuration');
    const occTithi = document.getElementById('occTithi');
    const occCrew = document.getElementById('occCrew');
    const setOccLines = (el, lines) => {
        if (!el) return;
        if (Array.isArray(lines)) {
            const nodes = [];
            lines.forEach((line, idx) => {
                if (idx > 0) nodes.push(document.createElement('br'));
                nodes.push(document.createTextNode(line));
            });
            el.replaceChildren(...nodes);
        } else {
            el.textContent = lines;
        }
    };
    const occData = {
        home: {
            title: 'New Home, Vastu & Threshold Sanctification',
            desc: 'Recommended before moving belongings or hosting guests so fire, Kalash Sthapana, and Ganapati blessings settle harmonious Vastu energy.',
            rituals: ['Ganapati Homa &', 'Vastu Shanti'],
            duration: ['3.5–4.0 Hours', '(Full Sankalpa)'],
            tithi: ['Shukla Paksha', 'Morning Muhurat'],
            crew: ['2 Pathashala Pandits', '+ 28-Item Kit']
        },
        family: {
            title: 'Childhood Samskaras & Milestone Naming',
            desc: 'Gentle infant-friendly morning ceremonies performed with minimal smoke, honey-gold rituals, and calm bilingual narration for grandparents and children.',
            rituals: ['Namakaran,', 'Annaprashan & Homa'],
            duration: ['1.5–2.5 Hours', '(Gentle Cradle)'],
            tithi: ['Rohini, Ashwini', 'or Pushya Day'],
            crew: ['1 Senior Pandit', '+ Cradle Altar Kit']
        },
        peace: {
            title: 'Graha Shanti, Recovery & Ancestral Harmony',
            desc: 'Focused planetary pacification and healing Vedic chanting selected around individual Janma Nakshatra dates.',
            rituals: ['Navagraha +', 'Mrityunjaya Japam'],
            duration: ['3.0–4.5 Hours', '(Multi-Chant)'],
            tithi: ['Ekadashi, Pradosh', 'or Shani Day'],
            crew: ['2–3 Veda Scholars', '+ Shanti Samagri Kit']
        },
        career: {
            title: 'Venture Opening, Dharma Prosperity & Office Pooja',
            desc: 'Punctual sunrise ceremonies tailored to office interiors, clinics, retail floors, and factory inaugurals with clean apartment-safe Kunds.',
            rituals: ['Lakshmi Kubera &', 'Ganapati Puja'],
            duration: ['1.5–2.5 Hours', '(Sunrise Slot)'],
            tithi: ['Abhijit Midday', 'or Guru/Shukra'],
            crew: ['1–2 Pandits', '+ Office Samagri Kit']
        }
    };
    if (occTabs.length && occTitle) {
        occTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                occTabs.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const item = occData[btn.dataset.occasionKey];
                if (!item) return;
                occTitle.textContent = item.title;
                occDesc.textContent = item.desc;
                setOccLines(occRituals, item.rituals);
                setOccLines(occDuration, item.duration);
                setOccLines(occTithi, item.tithi);
                setOccLines(occCrew, item.crew);
            });
        });
    }

    // 4. Contact: Prefill Consultation Template Helper
    const prefillBtn = document.getElementById('prefillInquiryBtn');
    const msgBox = document.getElementById('contact-msg');
    if (prefillBtn && msgBox) {
        prefillBtn.addEventListener('click', () => {
            msgBox.value = 'City & Venue: [Bengaluru • Apartment]\nPrimary Gotra / Nakshatra: [e.g., Bharadwaja / Rohini]\nPreferred Window: [Next Shukla Paksha Morning]\nExpected Guests: [20 family members]';
            msgBox.focus();
            msgBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            showToast('Consultation template inserted into the inquiry form.');
        });
    }

    // 5. Home 2: Real-Time 3D WebGL Sanctuary Altar (Three.js Carved Brass Prabhavali Arch, 5-Wick Nilavilakku Temple Lamp, Swinging Sanctuary Bells & Basalt Mirror Urli)
    const h2Hero = document.getElementById('h2Hero');
    const canvas3d = document.getElementById('h2Scene3D');
    const hitbox3d = document.getElementById('h2StageHitbox');
    const moodPills = document.querySelectorAll('.h2-3d-pill');
    const previewCard = document.getElementById('h2LivePreview');
    const previewBadge = document.getElementById('h2PreviewBadge');
    const previewTitle = document.getElementById('h2PreviewTitle');
    const previewDesc = document.getElementById('h2PreviewDesc');
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover)').matches;

    const moodConfigs = {
        dawn: {
            badge: '<span class="h2-live-pulse" aria-hidden="true"></span> Dawn Arghya Sankalpa',
            title: 'Ekadashi Vishnu Archana & Kalash Sthapana',
            desc: 'Synchronized to sunrise with Tulsi garlands, sealed Panchamrit kit & Pathashala priests.',
            keyColor: 0xFFE2A8,
            rimColor: 0xD97706,
            flameScale: 1.0,
            particleHex: 0xFBBF24
        },
        agni: {
            badge: '<span class="h2-live-pulse" aria-hidden="true"></span> Agni Yagna Invocation',
            title: 'Pre-Dawn Ganapati, Ayushya & Chandi Homam',
            desc: '2–5 Veda scholars fueled by Gaushala A2 Bilona ghee in smokeless copper Kunds.',
            keyColor: 0xFFAE70,
            rimColor: 0xEF4444,
            flameScale: 1.48,
            particleHex: 0xFB923C
        },
        pradosh: {
            badge: '<span class="h2-live-pulse" aria-hidden="true"></span> Pradosh Twilight Deepam',
            title: 'Home Mandap & Global NRI Pradosh Sankalpa',
            desc: 'In-person ceremonies across 18 cities plus live temple stream & express Prasad parcel.',
            keyColor: 0xDDD6FE,
            rimColor: 0x6366F1,
            flameScale: 1.18,
            particleHex: 0xFDE047
        }
    };

    let currentMood = 'dawn';
    let targetRotX = 0.12;
    let targetRotY = -0.18;
    let currentRotX = 0.12;
    let currentRotY = -0.18;
    let dragVelocityX = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;

    function applyMoodUI(mood) {
        if (!h2Hero || !moodConfigs[mood]) return;
        currentMood = mood;
        h2Hero.setAttribute('data-mood', mood);
        const cfg = moodConfigs[mood];
        moodPills.forEach(p => {
            const on = p.dataset.h2Orbit === mood;
            p.classList.toggle('active', on);
            p.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        if (previewCard) {
            previewCard.classList.add('is-swapping');
            setTimeout(() => {
                if (previewBadge) previewBadge.innerHTML = cfg.badge;
                if (previewTitle) previewTitle.textContent = cfg.title;
                if (previewDesc) previewDesc.textContent = cfg.desc;
                previewCard.classList.remove('is-swapping');
            }, 130);
        }
    }

    if (moodPills.length) {
        moodPills.forEach(btn => {
            btn.addEventListener('click', () => applyMoodUI(btn.dataset.h2Orbit));
        });
    }

    if (h2Hero && finePointer && !reducedMotion) {
        h2Hero.addEventListener('mousemove', (e) => {
            const hr = h2Hero.getBoundingClientRect();
            const nx = (e.clientX - hr.left) / hr.width;
            const ny = (e.clientY - hr.top) / hr.height;
            h2Hero.style.setProperty('--hx', `${(nx * 100).toFixed(1)}%`);
            h2Hero.style.setProperty('--hy', `${(ny * 100).toFixed(1)}%`);
            pointerNormX = (nx - 0.5) * 2;
            pointerNormY = (ny - 0.5) * 2;
        });
    }

    if (hitbox3d && !reducedMotion) {
        hitbox3d.addEventListener('pointerdown', (e) => {
            isDragging = true;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            hitbox3d.classList.add('is-dragging');
            if (hitbox3d.setPointerCapture) hitbox3d.setPointerCapture(e.pointerId);
        });
        hitbox3d.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - dragStartX;
            const dy = e.clientY - dragStartY;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            dragVelocityX = Math.max(-0.08, Math.min(0.08, dx * 0.0035));
            targetRotY += dx * 0.011;
            targetRotX = Math.max(-0.30, Math.min(0.55, targetRotX + dy * 0.008));
        });
        const stopDrag = () => {
            isDragging = false;
            hitbox3d.classList.remove('is-dragging');
        };
        hitbox3d.addEventListener('pointerup', stopDrag);
        hitbox3d.addEventListener('pointercancel', stopDrag);
    }

    function run2DFallback3D() {
        if (!canvas3d || !canvas3d.getContext || !hitbox3d) return;
        const ctx = canvas3d.getContext('2d');
        let cw = 0;
        let ch = 0;
        const sync = () => {
            const r = canvas3d.parentElement.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            cw = r.width;
            ch = r.height;
            canvas3d.width = Math.max(1, Math.floor(cw * dpr));
            canvas3d.height = Math.max(1, Math.floor(ch * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        sync();
        window.addEventListener('resize', sync);
        const pts = Array.from({ length: 40 }, (_, i) => ({
            a: (i / 40) * Math.PI * 2,
            r: 42 + (i % 3) * 26,
            y: ((i % 5) - 2) * 20
        }));
        let angle = 0;
        const draw = () => {
            ctx.clearRect(0, 0, cw, ch);
            const hb = hitbox3d.getBoundingClientRect();
            const hr = h2Hero.getBoundingClientRect();
            const ox = hb.left - hr.left + hb.width * 0.5;
            const oy = hb.top - hr.top + hb.height * 0.44;
            if (!reducedMotion && !isDragging) angle += 0.01;
            const ry = angle + targetRotY;
            for (const p of pts) {
                const px = Math.cos(p.a + ry) * p.r;
                const pz = Math.sin(p.a + ry) * p.r;
                const scale = 300 / (300 + pz);
                const sx = ox + px * scale;
                const sy = oy + (p.y * Math.cos(targetRotX) - pz * 0.35 * Math.sin(targetRotX)) * scale;
                ctx.fillStyle = `rgba(251, 191, 36, ${(0.22 + 0.45 * scale).toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(sx, sy, Math.max(1.2, 2.6 * scale), 0, Math.PI * 2);
                ctx.fill();
            }
            requestAnimationFrame(draw);
        };
        requestAnimationFrame(draw);
    }

    if (h2Hero && canvas3d && hitbox3d) {
        let webglReady = false;
        if (typeof THREE !== 'undefined') {
            try {
                const renderer = new THREE.WebGLRenderer({ canvas: canvas3d, alpha: true, antialias: true, powerPreference: 'high-performance' });
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                renderer.outputEncoding = THREE.sRGBEncoding;
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.04;
                renderer.shadowMap.enabled = true;
                renderer.shadowMap.type = THREE.PCFSoftShadowMap;

                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
                camera.position.set(0, 0.85, 7.2);
                camera.lookAt(0, 0.05, 0);

                // Seeded deterministic PRNG for rich organic procedural textures
                let randSeed = 1082026;
                const sRand = () => {
                    randSeed = (randSeed * 1664525 + 1013904223) >>> 0;
                    return randSeed / 4294967296;
                };

                const makeCanvas = (w, h) => {
                    const c = document.createElement('canvas');
                    c.width = w;
                    c.height = h;
                    return c;
                };

                // High-Detail Temple Sanctum Reflection Environment Map (Pillars, Archways & Warm Oil Lamps)
                const createTempleEnvTexture = () => {
                    const c = makeCanvas(1024, 512);
                    const g = c.getContext('2d');
                    const bg = g.createLinearGradient(0, 0, 0, 512);
                    bg.addColorStop(0.00, '#0E0707');
                    bg.addColorStop(0.28, '#26120D');
                    bg.addColorStop(0.48, '#3B1C12');
                    bg.addColorStop(0.56, '#140907');
                    bg.addColorStop(1.00, '#050202');
                    g.fillStyle = bg;
                    g.fillRect(0, 0, 1024, 512);

                    // Subtle reflected temple colonnade pillars for realistic metallic vertical highlights
                    for (let p = 0; p < 12; p++) {
                        const px = 40 + p * 86;
                        const pw = 22 + (p % 3) * 6;
                        const pg = g.createLinearGradient(px, 90, px + pw, 90);
                        pg.addColorStop(0, 'rgba(12, 6, 5, 0.92)');
                        pg.addColorStop(0.45, 'rgba(110, 56, 30, 0.38)');
                        pg.addColorStop(1, 'rgba(12, 6, 5, 0.92)');
                        g.fillStyle = pg;
                        g.fillRect(px, 85, pw, 260);
                    }

                    // Warm key highlight clusters & sanctuary diya arrays
                    const spots = [
                        { x: 220, y: 145, r: 120, c0: 'rgba(255, 236, 178, 0.95)', c1: 'rgba(217, 119, 6, 0.34)' },
                        { x: 760, y: 158, r: 110, c0: 'rgba(255, 224, 146, 0.88)', c1: 'rgba(180, 83, 9, 0.30)' },
                        { x: 512, y: 220, r: 160, c0: 'rgba(255, 206, 118, 0.56)', c1: 'rgba(124, 45, 18, 0.16)' },
                        { x: 96, y: 292, r: 78, c0: 'rgba(251, 146, 60, 0.68)', c1: 'rgba(124, 45, 18, 0.12)' },
                        { x: 928, y: 288, r: 78, c0: 'rgba(251, 146, 60, 0.68)', c1: 'rgba(124, 45, 18, 0.12)' },
                        { x: 350, y: 74, r: 58, c0: 'rgba(226, 214, 255, 0.28)', c1: 'rgba(99, 102, 241, 0.08)' },
                        { x: 675, y: 78, r: 58, c0: 'rgba(226, 214, 255, 0.28)', c1: 'rgba(99, 102, 241, 0.08)' }
                    ];
                    for (const sp of spots) {
                        const rg = g.createRadialGradient(sp.x, sp.y, 2, sp.x, sp.y, sp.r);
                        rg.addColorStop(0, sp.c0);
                        rg.addColorStop(0.42, sp.c1);
                        rg.addColorStop(1, 'rgba(0,0,0,0)');
                        g.fillStyle = rg;
                        g.beginPath();
                        g.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
                        g.fill();
                    }

                    // Pinpoint temple oil lamp reflections along horizon
                    for (let k = 0; k < 28; k++) {
                        const lx = 30 + k * 36 + (sRand() - 0.5) * 14;
                        const ly = 236 + (sRand() - 0.5) * 32;
                        const lr = 7 + sRand() * 11;
                        const lg = g.createRadialGradient(lx, ly, 1, lx, ly, lr);
                        lg.addColorStop(0, 'rgba(255, 246, 210, 0.96)');
                        lg.addColorStop(0.35, 'rgba(245, 158, 11, 0.45)');
                        lg.addColorStop(1, 'rgba(0,0,0,0)');
                        g.fillStyle = lg;
                        g.beginPath();
                        g.arc(lx, ly, lr, 0, Math.PI * 2);
                        g.fill();
                    }

                    const tex = new THREE.CanvasTexture(c);
                    tex.encoding = THREE.sRGBEncoding;
                    tex.mapping = THREE.EquirectangularReflectionMapping;
                    return tex;
                };

                const pmrem = new THREE.PMREMGenerator(renderer);
                pmrem.compileEquirectangularShader();
                const envSourceTex = createTempleEnvTexture();
                const envRT = pmrem.fromEquirectangular(envSourceTex);
                scene.environment = envRT.texture;
                envSourceTex.dispose();
                pmrem.dispose();

                // Hand-Hammered & Lathe-Turned Temple Bronze Textures (Albedo Patina + Hammer Bump + Varied Roughness)
                const createBrassTextures = () => {
                    const S = 512;
                    const colC = makeCanvas(S, S);
                    const bumpC = makeCanvas(S, S);
                    const roughC = makeCanvas(S, S);
                    const cg = colC.getContext('2d');
                    const bg = bumpC.getContext('2d');
                    const rg = roughC.getContext('2d');

                    cg.fillStyle = '#D59C3C';
                    cg.fillRect(0, 0, S, S);
                    bg.fillStyle = '#808080';
                    bg.fillRect(0, 0, S, S);
                    rg.fillStyle = '#868686';
                    rg.fillRect(0, 0, S, S);

                    // Subtle warm artisanal gold-to-bronze tonal mottling & hand-hammered planishing marks
                    for (let i = 0; i < 1900; i++) {
                        const x = sRand() * S;
                        const y = sRand() * S;
                        const r = 2.5 + sRand() * 9.5;
                        const dark = sRand() > 0.48;
                        cg.fillStyle = dark ? 'rgba(92, 54, 12, 0.08)' : 'rgba(255, 224, 148, 0.07)';
                        cg.beginPath();
                        cg.arc(x, y, r, 0, Math.PI * 2);
                        cg.fill();

                        const bGrad = bg.createRadialGradient(x, y, 0.5, x, y, r);
                        bGrad.addColorStop(0, dark ? 'rgba(92,92,92,0.22)' : 'rgba(164,164,164,0.18)');
                        bGrad.addColorStop(1, 'rgba(128,128,128,0)');
                        bg.fillStyle = bGrad;
                        bg.beginPath();
                        bg.arc(x, y, r, 0, Math.PI * 2);
                        bg.fill();

                        const rVal = dark ? 175 : 88;
                        rg.fillStyle = `rgba(${rVal},${rVal},${rVal},0.16)`;
                        rg.beginPath();
                        rg.arc(x, y, r * 0.95, 0, Math.PI * 2);
                        rg.fill();
                    }

                    // Precision lathe-turning brush lines & aged oxidation striations
                    for (let y = 0; y < S; y++) {
                        const wave = Math.sin(y * 0.42) * 0.5 + 0.5;
                        if (y % 2 === 0) {
                            const bv = Math.floor(114 + wave * 28 + (sRand() - 0.5) * 16);
                            bg.fillStyle = `rgba(${bv},${bv},${bv},0.42)`;
                            bg.fillRect(0, y, S, 1);
                            const rv = Math.floor(96 + wave * 54 + (sRand() - 0.5) * 24);
                            rg.fillStyle = `rgba(${rv},${rv},${rv},0.35)`;
                            rg.fillRect(0, y, S, 1);
                        }
                        if (y % 24 === 0) {
                            cg.fillStyle = 'rgba(74, 42, 10, 0.14)';
                            cg.fillRect(0, y, S, 2);
                        }
                    }

                    // Tiny oxidized brass age pores breaking up plastic perfection
                    for (let i = 0; i < 2400; i++) {
                        const x = sRand() * S;
                        const y = sRand() * S;
                        const sz = 1 + (i % 2);
                        cg.fillStyle = i % 3 === 0 ? 'rgba(66, 36, 8, 0.22)' : 'rgba(255, 232, 175, 0.14)';
                        cg.fillRect(x, y, sz, sz);
                        const rv = i % 3 === 0 ? 205 : 70;
                        rg.fillStyle = `rgba(${rv},${rv},${rv},0.3)`;
                        rg.fillRect(x, y, sz, sz);
                    }

                    const map = new THREE.CanvasTexture(colC);
                    map.encoding = THREE.sRGBEncoding;
                    map.wrapS = map.wrapT = THREE.RepeatWrapping;
                    map.repeat.set(2, 2);

                    const bumpMap = new THREE.CanvasTexture(bumpC);
                    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
                    bumpMap.repeat.set(2, 2);

                    const roughnessMap = new THREE.CanvasTexture(roughC);
                    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
                    roughnessMap.repeat.set(2, 2);
                    return { map, bumpMap, roughnessMap };
                };

                // Carved Damp Black Krishna-Shila Temple Basalt Textures
                const createBasaltTextures = () => {
                    const S = 512;
                    const colC = makeCanvas(S, S);
                    const bmpC = makeCanvas(S, S);
                    const rghC = makeCanvas(S, S);
                    const cg = colC.getContext('2d');
                    const bg = bmpC.getContext('2d');
                    const rg = rghC.getContext('2d');

                    cg.fillStyle = '#131215';
                    cg.fillRect(0, 0, S, S);
                    bg.fillStyle = '#808080';
                    bg.fillRect(0, 0, S, S);
                    rg.fillStyle = '#8e8e8e';
                    rg.fillRect(0, 0, S, S);

                    // Crystalline volcanic basalt mineral grain & damp temple oil patina
                    for (let i = 0; i < 6500; i++) {
                        const x = sRand() * S;
                        const y = sRand() * S;
                        const s = 1 + (i % 3);
                        const t = i % 5;
                        cg.fillStyle =
                            t === 0 ? 'rgba(34, 32, 38, 0.65)' :
                            t === 1 ? 'rgba(8, 7, 9, 0.72)' :
                            t === 2 ? 'rgba(72, 68, 76, 0.34)' :
                            t === 3 ? 'rgba(46, 38, 34, 0.25)' : 'rgba(20, 18, 22, 0.58)';
                        cg.fillRect(x, y, s, s);
                        const bv = t === 2 ? 185 : t === 1 ? 58 : t === 0 ? 150 : 112;
                        bg.fillStyle = `rgba(${bv},${bv},${bv},0.55)`;
                        bg.fillRect(x, y, s, s);
                        const rv = t === 2 ? 75 : t === 1 ? 180 : 125;
                        rg.fillStyle = `rgba(${rv},${rv},${rv},0.45)`;
                        rg.fillRect(x, y, s, s);
                    }
                    // Fine chiseled turning grooves
                    for (let y = 0; y < S; y += 12) {
                        cg.fillStyle = 'rgba(0, 0, 0, 0.22)';
                        cg.fillRect(0, y, S, 2);
                        bg.fillStyle = 'rgba(70, 70, 70, 0.45)';
                        bg.fillRect(0, y, S, 2);
                    }
                    const map = new THREE.CanvasTexture(colC);
                    map.encoding = THREE.sRGBEncoding;
                    map.wrapS = map.wrapT = THREE.RepeatWrapping;
                    map.repeat.set(3, 1);

                    const bumpMap = new THREE.CanvasTexture(bmpC);
                    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
                    bumpMap.repeat.set(3, 1);

                    const roughnessMap = new THREE.CanvasTexture(rghC);
                    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
                    roughnessMap.repeat.set(3, 1);
                    return { map, bumpMap, roughnessMap };
                };

                const createWaterRippleBump = () => {
                    const c = makeCanvas(512, 512);
                    const g = c.getContext('2d');
                    g.fillStyle = '#808080';
                    g.fillRect(0, 0, 512, 512);
                    for (let r = 10; r < 248; r += 11) {
                        const a = Math.max(0.04, 0.42 * (1 - r / 252));
                        g.strokeStyle = `rgba(218, 218, 218, ${a.toFixed(2)})`;
                        g.lineWidth = 2.6;
                        g.beginPath();
                        g.arc(256, 256, r, 0, Math.PI * 2);
                        g.stroke();
                    }
                    // Secondary micro interference ripples from floating lotuses
                    const centers = [[355, 320], [150, 310], [260, 130]];
                    for (const [cx, cy] of centers) {
                        for (let r = 8; r < 82; r += 10) {
                            const a = Math.max(0.03, 0.34 * (1 - r / 84));
                            g.strokeStyle = `rgba(225, 225, 225, ${a.toFixed(2)})`;
                            g.lineWidth = 1.8;
                            g.beginPath();
                            g.arc(cx, cy, r, 0, Math.PI * 2);
                            g.stroke();
                        }
                    }
                    return new THREE.CanvasTexture(c);
                };

                const createRadialGlowTexture = (innerRGBA, midRGBA, outerRGBA) => {
                    const c = makeCanvas(256, 256);
                    const g = c.getContext('2d');
                    const rg = g.createRadialGradient(128, 128, 2, 128, 128, 128);
                    rg.addColorStop(0.0, innerRGBA);
                    rg.addColorStop(0.36, midRGBA);
                    rg.addColorStop(1.0, outerRGBA || 'rgba(0, 0, 0, 0)');
                    g.fillStyle = rg;
                    g.fillRect(0, 0, 256, 256);
                    const tex = new THREE.CanvasTexture(c);
                    tex.encoding = THREE.sRGBEncoding;
                    return tex;
                };

                // Botanical Veined Lotus Petal & Padma Leaf Procedural Textures
                const createLotusPetalTexture = (innerHex, midHex, tipHex) => {
                    const c = makeCanvas(128, 256);
                    const g = c.getContext('2d');
                    const lg = g.createLinearGradient(0, 256, 0, 0);
                    lg.addColorStop(0.0, innerHex);
                    lg.addColorStop(0.58, midHex);
                    lg.addColorStop(1.0, tipHex);
                    g.fillStyle = lg;
                    g.fillRect(0, 0, 128, 256);
                    g.strokeStyle = 'rgba(130, 30, 48, 0.22)';
                    g.lineWidth = 1.4;
                    for (let v = -4; v <= 4; v++) {
                        g.beginPath();
                        g.moveTo(64 + v * 3, 256);
                        g.quadraticCurveTo(64 + v * 13, 128, 64 + v * 5, 0);
                        g.stroke();
                    }
                    const tex = new THREE.CanvasTexture(c);
                    tex.encoding = THREE.sRGBEncoding;
                    return tex;
                };

                const createLilyPadTexture = () => {
                    const c = makeCanvas(256, 256);
                    const g = c.getContext('2d');
                    const rg = g.createRadialGradient(128, 128, 8, 128, 128, 124);
                    rg.addColorStop(0.0, '#274E2E');
                    rg.addColorStop(0.65, '#19371E');
                    rg.addColorStop(1.0, '#0E2212');
                    g.fillStyle = rg;
                    g.fillRect(0, 0, 256, 256);
                    g.strokeStyle = 'rgba(138, 184, 112, 0.28)';
                    g.lineWidth = 1.6;
                    for (let a = 0; a < 18; a++) {
                        const ang = (a / 18) * Math.PI * 2;
                        g.beginPath();
                        g.moveTo(128, 128);
                        g.lineTo(128 + Math.cos(ang) * 124, 128 + Math.sin(ang) * 124);
                        g.stroke();
                    }
                    const tex = new THREE.CanvasTexture(c);
                    tex.encoding = THREE.sRGBEncoding;
                    return tex;
                };

                // Lighting Rig: Soft Shadow-Casting Key Light, Sanctuary Rim Fill & Flickering Challenged Diya Radiance
                const hemiLight = new THREE.HemisphereLight(0xFFF1D6, 0x1A0C0A, 0.42);
                scene.add(hemiLight);

                const keyLight = new THREE.DirectionalLight(0xFFE2AD, 1.45);
                keyLight.position.set(3.4, 5.6, 5.4);
                keyLight.castShadow = true;
                keyLight.shadow.mapSize.set(1024, 1024);
                keyLight.shadow.camera.near = 2.0;
                keyLight.shadow.camera.far = 16.0;
                keyLight.shadow.camera.left = -2.4;
                keyLight.shadow.camera.right = 2.4;
                keyLight.shadow.camera.top = 2.4;
                keyLight.shadow.camera.bottom = -2.4;
                keyLight.shadow.bias = -0.0005;
                keyLight.shadow.normalBias = 0.025;
                scene.add(keyLight);

                const rimLight = new THREE.PointLight(0xD97706, 2.35, 16);
                rimLight.position.set(-4.0, 3.2, -3.1);
                scene.add(rimLight);

                const backEdgeLight = new THREE.DirectionalLight(0xFBBF24, 0.55);
                backEdgeLight.position.set(-2.5, 4.2, -4.5);
                scene.add(backEdgeLight);

                const diyaGlowLight = new THREE.PointLight(0xFFA024, 2.55, 7.5, 1.4);
                diyaGlowLight.position.set(0, 0.34, 0.58);
                scene.add(diyaGlowLight);

                const bowlReflectLight = new THREE.PointLight(0xD97706, 0.72, 4.5, 1.6);
                bowlReflectLight.position.set(0, -0.45, 0.95);
                scene.add(bowlReflectLight);

                // Photographic PBR Architectural Materials
                const brassTex = createBrassTextures();
                const brassMat = new THREE.MeshPhysicalMaterial({
                    color: 0xFFE3A8,
                    map: brassTex.map,
                    metalness: 0.92,
                    roughness: 0.25,
                    roughnessMap: brassTex.roughnessMap,
                    bumpMap: brassTex.bumpMap,
                    bumpScale: 0.014,
                    clearcoat: 0.22,
                    clearcoatRoughness: 0.24,
                    envMapIntensity: 1.55
                });
                const antiqueBrassMat = new THREE.MeshPhysicalMaterial({
                    color: 0xB88332,
                    map: brassTex.map,
                    metalness: 0.88,
                    roughness: 0.34,
                    roughnessMap: brassTex.roughnessMap,
                    bumpMap: brassTex.bumpMap,
                    bumpScale: 0.015,
                    clearcoat: 0.14,
                    clearcoatRoughness: 0.32,
                    envMapIntensity: 1.32
                });
                const carvedBronzeMat = new THREE.MeshPhysicalMaterial({
                    color: 0x7A4F16,
                    map: brassTex.map,
                    metalness: 0.84,
                    roughness: 0.42,
                    roughnessMap: brassTex.roughnessMap,
                    bumpMap: brassTex.bumpMap,
                    bumpScale: 0.018,
                    envMapIntensity: 1.15
                });
                const basaltTex = createBasaltTextures();
                const basaltMat = new THREE.MeshPhysicalMaterial({
                    color: 0xFFFFFF,
                    map: basaltTex.map,
                    bumpMap: basaltTex.bumpMap,
                    bumpScale: 0.022,
                    roughnessMap: basaltTex.roughnessMap,
                    metalness: 0.14,
                    roughness: 0.36,
                    clearcoat: 0.16,
                    clearcoatRoughness: 0.38,
                    envMapIntensity: 0.78
                });
                const mirrorWaterMat = new THREE.MeshPhysicalMaterial({
                    color: 0x090708,
                    bumpMap: createWaterRippleBump(),
                    bumpScale: 0.0055,
                    metalness: 0.56,
                    roughness: 0.035,
                    clearcoat: 0.92,
                    clearcoatRoughness: 0.04,
                    envMapIntensity: 2.35
                });
                const lotusOuterMat = new THREE.MeshPhysicalMaterial({
                    map: createLotusPetalTexture('#6B1325', '#B9384F', '#FCE7EA'),
                    metalness: 0.02,
                    roughness: 0.36,
                    clearcoat: 0.14,
                    clearcoatRoughness: 0.35,
                    envMapIntensity: 0.85,
                    side: THREE.DoubleSide
                });
                const lotusInnerMat = new THREE.MeshPhysicalMaterial({
                    map: createLotusPetalTexture('#9D293D', '#E88A97', '#FFF8F3'),
                    metalness: 0.02,
                    roughness: 0.34,
                    clearcoat: 0.16,
                    clearcoatRoughness: 0.3,
                    envMapIntensity: 0.9,
                    side: THREE.DoubleSide
                });
                const lotusGoldMat = new THREE.MeshStandardMaterial({
                    color: 0xEAB308,
                    metalness: 0.42,
                    roughness: 0.36,
                    emissive: 0x422006,
                    emissiveIntensity: 0.25
                });
                const lilyPadMat = new THREE.MeshPhysicalMaterial({
                    map: createLilyPadTexture(),
                    metalness: 0.04,
                    roughness: 0.28,
                    clearcoat: 0.32,
                    clearcoatRoughness: 0.28,
                    envMapIntensity: 0.95
                });
                const gheeMat = new THREE.MeshPhysicalMaterial({
                    color: 0x6E2E04,
                    metalness: 0.12,
                    roughness: 0.06,
                    clearcoat: 0.88,
                    clearcoatRoughness: 0.05,
                    envMapIntensity: 1.75
                });
                const wickMat = new THREE.MeshStandardMaterial({
                    color: 0x1A100B,
                    roughness: 0.96
                });
                const emberMat = new THREE.MeshBasicMaterial({
                    color: 0xFF5A1F
                });

                const shadowCasterHelper = (obj) => {
                    obj.castShadow = true;
                    obj.receiveShadow = true;
                    return obj;
                };

                const altarGroup = new THREE.Group();
                altarGroup.position.y = -0.22;
                scene.add(altarGroup);

                // 0. Tight Soft Contact AO under plinth (no exterior floor shadow projection over hero backdrop)
                const aoDiscTex = createRadialGlowTexture('rgba(4, 2, 2, 0.85)', 'rgba(6, 3, 3, 0.35)', 'rgba(0, 0, 0, 0)');
                const plinthAOPlane = new THREE.Mesh(
                    new THREE.PlaneGeometry(3.35, 3.35),
                    new THREE.MeshBasicMaterial({ map: aoDiscTex, transparent: true, depthWrite: false })
                );
                plinthAOPlane.rotation.x = -Math.PI / 2;
                plinthAOPlane.position.y = -1.044;
                altarGroup.add(plinthAOPlane);

                const floorGlowTex = createRadialGlowTexture('rgba(180, 95, 16, 0.16)', 'rgba(92, 34, 14, 0.07)', 'rgba(0, 0, 0, 0)');
                const floorGlowPlane = new THREE.Mesh(
                    new THREE.PlaneGeometry(4.8, 4.8),
                    new THREE.MeshBasicMaterial({ map: floorGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                floorGlowPlane.rotation.x = -Math.PI / 2;
                floorGlowPlane.position.y = -1.046;
                altarGroup.add(floorGlowPlane);

                // 1. Stepped Carved Krishna-Shila Basalt Plinth & Fluted Lotus Urli Mirror Basin
                const plinthPts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(1.48, 0.0),
                    new THREE.Vector2(1.47, 0.03),
                    new THREE.Vector2(1.40, 0.05),
                    new THREE.Vector2(1.40, 0.085),
                    new THREE.Vector2(1.34, 0.115),
                    new THREE.Vector2(0.0, 0.115)
                ];
                const basaltBase = shadowCasterHelper(new THREE.Mesh(new THREE.LatheGeometry(plinthPts, 72), basaltMat));
                basaltBase.position.y = -1.04;
                altarGroup.add(basaltBase);

                const baseBrassTrim = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(1.345, 0.017, 14, 72), carvedBronzeMat));
                baseBrassTrim.rotation.x = Math.PI / 2;
                baseBrassTrim.position.y = -0.926;
                altarGroup.add(baseBrassTrim);

                const urliPts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(1.06, 0.0),
                    new THREE.Vector2(1.16, 0.06),
                    new THREE.Vector2(1.24, 0.14),
                    new THREE.Vector2(1.27, 0.205),
                    new THREE.Vector2(1.21, 0.242),
                    new THREE.Vector2(1.14, 0.236),
                    new THREE.Vector2(1.11, 0.175),
                    new THREE.Vector2(0.95, 0.115),
                    new THREE.Vector2(0.0, 0.085)
                ];
                const urliMesh = shadowCasterHelper(new THREE.Mesh(new THREE.LatheGeometry(urliPts, 72), basaltMat));
                urliMesh.position.y = -0.93;
                altarGroup.add(urliMesh);

                // Carved vertical stone ribs flush along exterior Urli wall flare
                const ribGeo = new THREE.SphereGeometry(0.036, 10, 8);
                ribGeo.scale(0.62, 2.15, 0.55);
                for (let r = 0; r < 28; r++) {
                    const ra = (r / 28) * Math.PI * 2;
                    const rib = new THREE.Mesh(ribGeo, basaltMat);
                    rib.position.set(Math.cos(ra) * 1.195, -0.822, Math.sin(ra) * 1.195);
                    rib.rotation.order = 'YXZ';
                    rib.rotation.y = -ra;
                    rib.rotation.z = -0.38;
                    rib.castShadow = true;
                    rib.receiveShadow = true;
                    altarGroup.add(rib);
                }

                const urliRimTrim = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.017, 14, 72), brassMat));
                urliRimTrim.rotation.x = Math.PI / 2;
                urliRimTrim.position.y = -0.69;
                altarGroup.add(urliRimTrim);

                const waterMirror = new THREE.Mesh(new THREE.CylinderGeometry(1.115, 1.115, 0.014, 64), mirrorWaterMat);
                waterMirror.position.y = -0.775;
                waterMirror.receiveShadow = true;
                altarGroup.add(waterMirror);

                // Dark wet meniscus contact ring where consecrated water meets stone Urli wall & central pedestal
                const createWaterEdgeAOTex = () => {
                    const c = makeCanvas(256, 256);
                    const g = c.getContext('2d');
                    const rg = g.createRadialGradient(128, 128, 22, 128, 128, 127);
                    rg.addColorStop(0.0, 'rgba(4, 2, 2, 0.68)');
                    rg.addColorStop(0.18, 'rgba(4, 2, 2, 0.0)');
                    rg.addColorStop(0.84, 'rgba(4, 2, 2, 0.0)');
                    rg.addColorStop(0.96, 'rgba(4, 2, 2, 0.72)');
                    rg.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
                    g.fillStyle = rg;
                    g.fillRect(0, 0, 256, 256);
                    return new THREE.CanvasTexture(c);
                };
                const waterAOPlane = new THREE.Mesh(
                    new THREE.PlaneGeometry(2.18, 2.18),
                    new THREE.MeshBasicMaterial({
                        map: createWaterEdgeAOTex(),
                        transparent: true,
                        depthWrite: false
                    })
                );
                waterAOPlane.rotation.x = -Math.PI / 2;
                waterAOPlane.position.y = -0.7675;
                altarGroup.add(waterAOPlane);

                // Central Carved Padma Peetha Island Pedestal inside Urli
                const islandPts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(0.45, 0.0),
                    new THREE.Vector2(0.42, 0.045),
                    new THREE.Vector2(0.35, 0.115),
                    new THREE.Vector2(0.33, 0.165),
                    new THREE.Vector2(0.0, 0.165)
                ];
                const centerIsland = shadowCasterHelper(new THREE.Mesh(new THREE.LatheGeometry(islandPts, 48), basaltMat));
                centerIsland.position.y = -0.855;
                altarGroup.add(centerIsland);

                const islandRing = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.016, 12, 48), brassMat));
                islandRing.rotation.x = Math.PI / 2;
                islandRing.position.y = -0.688;
                altarGroup.add(islandRing);

                const islandWaterAO = new THREE.Mesh(
                    new THREE.PlaneGeometry(1.06, 1.06),
                    new THREE.MeshBasicMaterial({ map: aoDiscTex, transparent: true, depthWrite: false })
                );
                islandWaterAO.rotation.x = -Math.PI / 2;
                islandWaterAO.position.y = -0.767;
                altarGroup.add(islandWaterAO);

                // Sculpted Cupped Botanical Lotus Blossoms, Waxed Lily Pads & Floating Petals
                const makeCurvedPetalGeo = (w, h) => {
                    const g = new THREE.PlaneGeometry(w, h, 4, 6);
                    const pos = g.attributes.position;
                    for (let i = 0; i < pos.count; i++) {
                        const px = pos.getX(i);
                        const py = pos.getY(i);
                        const v = (py + h * 0.5) / h;
                        const u = px / (w * 0.5);
                        const widthProfile = Math.sin(Math.pow(v, 0.72) * Math.PI);
                        pos.setX(i, px * widthProfile);
                        pos.setY(i, v * h);
                        pos.setZ(i, (1.0 - u * u) * 0.015 * Math.sin(v * Math.PI) + Math.pow(v, 1.55) * 0.024);
                    }
                    g.computeVertexNormals();
                    return g;
                };
                const outerPetalGeo = makeCurvedPetalGeo(0.092, 0.155);
                const innerPetalGeo = makeCurvedPetalGeo(0.072, 0.125);
                const loosePetalGeo = makeCurvedPetalGeo(0.056, 0.088);
                const lilyPadGeo = new THREE.CylinderGeometry(0.185, 0.185, 0.006, 28, 1, false, 0, Math.PI * 1.88);

                const createLotusBloom = (x, z, rotY, sc = 1) => {
                    const bloom = new THREE.Group();
                    bloom.position.set(x, -0.766, z);
                    bloom.rotation.y = rotY;
                    bloom.scale.setScalar(sc);

                    const ao = new THREE.Mesh(
                        new THREE.PlaneGeometry(0.42, 0.42),
                        new THREE.MeshBasicMaterial({ map: aoDiscTex, transparent: true, opacity: 0.85, depthWrite: false })
                    );
                    ao.rotation.x = -Math.PI / 2;
                    ao.position.y = 0.0005;
                    bloom.add(ao);

                    const pad = new THREE.Mesh(lilyPadGeo, lilyPadMat);
                    pad.position.set(0.01, 0.003, -0.01);
                    pad.rotation.y = rotY * 0.7;
                    pad.castShadow = true;
                    pad.receiveShadow = true;
                    bloom.add(pad);

                    for (let p = 0; p < 8; p++) {
                        const a = (p / 8) * Math.PI * 2;
                        const outerP = new THREE.Mesh(outerPetalGeo, lotusOuterMat);
                        outerP.rotation.order = 'YXZ';
                        outerP.rotation.y = a;
                        outerP.rotation.x = 1.18;
                        outerP.position.y = 0.008;
                        outerP.castShadow = true;
                        bloom.add(outerP);
                    }
                    for (let p = 0; p < 6; p++) {
                        const a = (p / 6) * Math.PI * 2 + 0.35;
                        const innerP = new THREE.Mesh(innerPetalGeo, lotusInnerMat);
                        innerP.rotation.order = 'YXZ';
                        innerP.rotation.y = a;
                        innerP.rotation.x = 0.78;
                        innerP.position.y = 0.012;
                        innerP.castShadow = true;
                        bloom.add(innerP);
                    }
                    for (let p = 0; p < 5; p++) {
                        const a = (p / 5) * Math.PI * 2 + 0.15;
                        const budP = new THREE.Mesh(innerPetalGeo, lotusInnerMat);
                        budP.scale.setScalar(0.75);
                        budP.rotation.order = 'YXZ';
                        budP.rotation.y = a;
                        budP.rotation.x = 0.42;
                        budP.position.y = 0.016;
                        bloom.add(budP);
                    }
                    const seed = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.018, 0.024, 14), lotusGoldMat);
                    seed.position.y = 0.026;
                    seed.castShadow = true;
                    bloom.add(seed);
                    return bloom;
                };
                altarGroup.add(
                    createLotusBloom(0.74, 0.44, 0.4, 1.04),
                    createLotusBloom(-0.76, 0.38, 1.9, 0.96),
                    createLotusBloom(0.05, -0.80, 3.1, 1.0)
                );

                // Loose single consecrated rose & lotus petals drifting across the water surface
                const loosePetalSpots = [
                    [0.34, 0.72, 0.8], [-0.42, 0.68, 2.2], [0.88, -0.22, 1.5],
                    [-0.86, -0.26, 4.1], [0.46, -0.68, 5.2], [-0.36, -0.74, 3.6], [0.02, 0.82, 2.9]
                ];
                for (const [px, pz, prot] of loosePetalSpots) {
                    const lp = new THREE.Mesh(loosePetalGeo, lotusOuterMat);
                    lp.position.set(px, -0.763, pz);
                    lp.rotation.order = 'YXZ';
                    lp.rotation.y = prot;
                    lp.rotation.x = 1.48;
                    lp.castShadow = true;
                    altarGroup.add(lp);
                }

                // 2. Sculpted Cast-Brass Fluted Nilavilakku Standing Temple Oil Lamp
                const lampPts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(0.31, 0.0),
                    new THREE.Vector2(0.305, 0.025),
                    new THREE.Vector2(0.28, 0.052),
                    new THREE.Vector2(0.165, 0.11),
                    new THREE.Vector2(0.088, 0.175),
                    new THREE.Vector2(0.076, 0.30),
                    new THREE.Vector2(0.152, 0.35),
                    new THREE.Vector2(0.072, 0.405),
                    new THREE.Vector2(0.068, 0.54),
                    new THREE.Vector2(0.166, 0.60),
                    new THREE.Vector2(0.066, 0.665),
                    new THREE.Vector2(0.072, 0.82),
                    new THREE.Vector2(0.148, 0.885),
                    new THREE.Vector2(0.23, 0.945),
                    new THREE.Vector2(0.46, 1.005),
                    new THREE.Vector2(0.50, 1.052),
                    new THREE.Vector2(0.47, 1.084),
                    new THREE.Vector2(0.415, 1.022),
                    new THREE.Vector2(0.095, 0.975),
                    new THREE.Vector2(0.062, 1.155),
                    new THREE.Vector2(0.132, 1.325),
                    new THREE.Vector2(0.058, 1.445),
                    new THREE.Vector2(0.026, 1.545),
                    new THREE.Vector2(0.0, 1.655)
                ];
                const nilavilakku = shadowCasterHelper(new THREE.Mesh(new THREE.LatheGeometry(lampPts, 72), brassMat));
                nilavilakku.position.y = -0.69;
                altarGroup.add(nilavilakku);

                // Recessed antique bronze decorative collar rings along Nilavilakku stem neck grooves
                for (const [ry, rr] of [[-0.515, 0.089], [-0.285, 0.075], [-0.025, 0.070], [0.278, 0.100], [0.752, 0.062]]) {
                    const colRing = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(rr, 0.011, 10, 44), carvedBronzeMat));
                    colRing.rotation.x = Math.PI / 2;
                    colRing.position.y = ry;
                    altarGroup.add(colRing);
                }

                // 12 sculpted brass lotus leaf calyx petals hugging the outside underside of the oil bowl
                const bowlLeafMat = antiqueBrassMat.clone();
                bowlLeafMat.side = THREE.DoubleSide;
                const bowlLeafGeo = makeCurvedPetalGeo(0.115, 0.185);
                for (let bl = 0; bl < 12; bl++) {
                    const ba = (bl / 12) * Math.PI * 2;
                    const leaf = new THREE.Mesh(bowlLeafGeo, bowlLeafMat);
                    leaf.position.set(Math.cos(ba) * 0.165, 0.172, Math.sin(ba) * 0.165);
                    leaf.rotation.order = 'YXZ';
                    leaf.rotation.y = -ba + Math.PI / 2;
                    leaf.rotation.x = 1.24;
                    leaf.castShadow = true;
                    altarGroup.add(leaf);
                }

                const gheePool = new THREE.Mesh(new THREE.CylinderGeometry(0.408, 0.408, 0.014, 48), gheeMat);
                gheePool.position.y = 0.33;
                gheePool.receiveShadow = true;
                altarGroup.add(gheePool);

                // 5 Sculpted Brass Pouring Spouts, Glowing Ember Cotton Wicks & Volumetric Shader Ghee Flames
                const spoutPts = [
                    new THREE.Vector2(0.018, 0.0),
                    new THREE.Vector2(0.048, 0.025),
                    new THREE.Vector2(0.042, 0.072),
                    new THREE.Vector2(0.026, 0.118),
                    new THREE.Vector2(0.014, 0.132),
                    new THREE.Vector2(0.004, 0.118),
                    new THREE.Vector2(0.0, 0.05)
                ];
                const spoutGeo = new THREE.LatheGeometry(spoutPts, 20);
                spoutGeo.scale(1.0, 1.0, 0.72);

                const flamePts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(0.022, 0.016),
                    new THREE.Vector2(0.042, 0.042),
                    new THREE.Vector2(0.040, 0.078),
                    new THREE.Vector2(0.026, 0.125),
                    new THREE.Vector2(0.010, 0.168),
                    new THREE.Vector2(0.0, 0.195)
                ];
                const volumetricFlameGeo = new THREE.LatheGeometry(flamePts, 24);
                const flameGlowTex = createRadialGlowTexture('rgba(255, 224, 130, 0.85)', 'rgba(249, 115, 22, 0.34)', 'rgba(0, 0, 0, 0)');
                const flameCoreTex = createRadialGlowTexture('rgba(255, 252, 232, 0.96)', 'rgba(255, 198, 92, 0.32)', 'rgba(0, 0, 0, 0)');

                const flameVertexShader = `
                    uniform float uTime;
                    uniform float uPhase;
                    varying float vH;
                    varying float vCenter;
                    void main() {
                        float h = clamp(position.y / 0.195, 0.0, 1.0);
                        vec3 pos = position;
                        float swayX = sin(uTime * 9.2 + uPhase + h * 4.2) * 0.011 * pow(h, 1.35);
                        float swayZ = cos(uTime * 7.6 + uPhase * 1.3 + h * 3.6) * 0.008 * pow(h, 1.35);
                        pos.x += swayX;
                        pos.z += swayZ;
                        pos.y *= 0.95 + 0.08 * sin(uTime * 11.4 + uPhase);
                        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
                        vec3 viewDir = normalize(-mvPos.xyz);
                        vec3 vNorm = normalize(normalMatrix * normal);
                        vH = h;
                        vCenter = clamp(abs(dot(vNorm, viewDir)), 0.0, 1.0);
                        gl_Position = projectionMatrix * mvPos;
                    }
                `;
                const flameFragmentShader = `
                    uniform float uIntensity;
                    varying float vH;
                    varying float vCenter;
                    void main() {
                        float edgeFade = pow(vCenter, 1.35);
                        float tipFade = 1.0 - smoothstep(0.60, 1.0, vH);
                        float baseFade = smoothstep(0.0, 0.09, vH);
                        float blueBand = smoothstep(0.01, 0.15, vH) * (1.0 - smoothstep(0.14, 0.33, vH));
                        float coreMask = pow(vCenter, 1.75) * smoothstep(0.07, 0.25, vH) * (1.0 - smoothstep(0.34, 0.72, vH));

                        vec3 cAmber = vec3(1.0, 0.42, 0.04);
                        vec3 cGold  = vec3(1.0, 0.80, 0.24);
                        vec3 cWhite = vec3(1.0, 0.97, 0.88);
                        vec3 cBlue  = vec3(0.20, 0.48, 1.0);

                        vec3 col = mix(cAmber, cGold, smoothstep(0.76, 0.18, vH) * vCenter);
                        col = mix(col, cWhite, clamp(coreMask * 1.35, 0.0, 1.0));
                        col = mix(col, cBlue, blueBand * 0.68 * (1.0 - vCenter * 0.35));

                        float alpha = clamp(edgeFade * tipFade * baseFade * (1.12 + 0.30 * uIntensity), 0.0, 0.95);
                        gl_FragColor = vec4(col * (1.28 + coreMask * 0.88), alpha);
                    }
                `;

                const flames = [];
                for (let d = 0; d < 5; d++) {
                    const angle = (d / 5) * Math.PI * 2 + Math.PI * 0.1;
                    const spoutGroup = new THREE.Group();
                    spoutGroup.rotation.y = -angle;

                    const spout = shadowCasterHelper(new THREE.Mesh(spoutGeo, brassMat));
                    spout.position.set(0.415, 0.34, 0);
                    spout.rotation.z = -1.08;
                    spoutGroup.add(spout);

                    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.011, 0.048, 10), wickMat);
                    wick.position.set(0.505, 0.394, 0);
                    wick.rotation.z = -0.32;
                    spoutGroup.add(wick);

                    const ember = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 8), emberMat);
                    ember.position.set(0.512, 0.414, 0);
                    spoutGroup.add(ember);

                    const flameGroup = new THREE.Group();
                    flameGroup.position.set(0.512, 0.406, 0);

                    const flameShaderMat = new THREE.ShaderMaterial({
                        uniforms: {
                            uTime: { value: 0 },
                            uPhase: { value: d * 1.45 },
                            uIntensity: { value: 1.0 }
                        },
                        vertexShader: flameVertexShader,
                        fragmentShader: flameFragmentShader,
                        transparent: true,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false,
                        side: THREE.FrontSide
                    });
                    const flameMesh = new THREE.Mesh(volumetricFlameGeo, flameShaderMat);

                    const haloSprite = new THREE.Sprite(new THREE.SpriteMaterial({
                        map: flameGlowTex,
                        color: 0xFFA524,
                        transparent: true,
                        opacity: 0.48,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    }));
                    haloSprite.position.y = 0.088;
                    haloSprite.scale.set(0.54, 0.56, 1);

                    const coreSprite = new THREE.Sprite(new THREE.SpriteMaterial({
                        map: flameCoreTex,
                        color: 0xFFF5D6,
                        transparent: true,
                        opacity: 0.62,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    }));
                    coreSprite.position.y = 0.064;
                    coreSprite.scale.set(0.20, 0.25, 1);

                    flameGroup.add(flameMesh, haloSprite, coreSprite);
                    spoutGroup.add(flameGroup);
                    altarGroup.add(spoutGroup);
                    flames.push({ group: flameGroup, mat: flameShaderMat, halo: haloSprite, core: coreSprite, phase: d * 1.35 });
                }

                // 3. Carved Cast-Bronze Prabhavali Temple Arch, Sculpted Jwala Flames & Kalash Crest Finial
                const archZ = -0.18;
                const pillarX = 1.26;
                for (const side of [-1, 1]) {
                    const px = side * pillarX;
                    const footAO = new THREE.Mesh(
                        new THREE.PlaneGeometry(0.36, 0.36),
                        new THREE.MeshBasicMaterial({ map: aoDiscTex, transparent: true, opacity: 0.72, depthWrite: false })
                    );
                    footAO.rotation.x = -Math.PI / 2;
                    footAO.position.set(px, -0.923, archZ);
                    altarGroup.add(footAO);

                    const pFoot = shadowCasterHelper(new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.140, 0.12, 32), antiqueBrassMat));
                    pFoot.position.set(px, -0.87, archZ);
                    altarGroup.add(pFoot);

                    const pBaseRing = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.015, 10, 28), carvedBronzeMat));
                    pBaseRing.rotation.x = Math.PI / 2;
                    pBaseRing.position.set(px, -0.805, archZ);
                    altarGroup.add(pBaseRing);

                    const pShaft = shadowCasterHelper(new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.070, 1.08, 32), brassMat));
                    pShaft.position.set(px, -0.28, archZ);
                    altarGroup.add(pShaft);

                    for (const ky of [-0.52, -0.28, -0.04]) {
                        const pKnop = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(ky === -0.28 ? 0.078 : 0.068, 0.016, 12, 28), ky === -0.28 ? brassMat : antiqueBrassMat));
                        pKnop.rotation.x = Math.PI / 2;
                        pKnop.position.set(px, ky, archZ);
                        altarGroup.add(pKnop);
                    }

                    const pCapital = shadowCasterHelper(new THREE.Mesh(new THREE.CylinderGeometry(0.106, 0.062, 0.105, 32), antiqueBrassMat));
                    pCapital.position.set(px, 0.25, archZ);
                    altarGroup.add(pCapital);
                }

                const outerArch = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(pillarX, 0.048, 20, 96, Math.PI), brassMat));
                outerArch.position.set(0, 0.26, archZ);
                altarGroup.add(outerArch);

                const innerArch = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(pillarX - 0.125, 0.022, 14, 84, Math.PI), antiqueBrassMat));
                innerArch.position.set(0, 0.26, archZ);
                altarGroup.add(innerArch);

                // Brass bracket corbel joints uniting inner arch rail cleanly to left & right column capitals
                for (const bSide of [-1, 1]) {
                    const archBridge = shadowCasterHelper(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.145, 16), antiqueBrassMat));
                    archBridge.rotation.z = Math.PI / 2;
                    archBridge.position.set(bSide * (pillarX - 0.06), 0.26, archZ);
                    altarGroup.add(archBridge);

                    const archJointStud = shadowCasterHelper(new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 12), brassMat));
                    archJointStud.position.set(bSide * (pillarX - 0.125), 0.26, archZ);
                    altarGroup.add(archJointStud);
                }

                // Carved Jwala Flame Scrolls & Bronze Studs along Prabhavali Arch (replacing rigid cones)
                const jwalaPts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(0.032, 0.012),
                    new THREE.Vector2(0.042, 0.045),
                    new THREE.Vector2(0.026, 0.095),
                    new THREE.Vector2(0.009, 0.138),
                    new THREE.Vector2(0.0, 0.155)
                ];
                const jwalaGeo = new THREE.LatheGeometry(jwalaPts, 18);
                jwalaGeo.scale(1.0, 1.0, 0.48);
                const archBeadGeo = new THREE.SphereGeometry(0.020, 12, 10);

                for (let c = 0; c <= 12; c++) {
                    const ca = (c / 12) * Math.PI * 0.86 + Math.PI * 0.07;
                    if (c !== 6) {
                        const jwala = shadowCasterHelper(new THREE.Mesh(jwalaGeo, brassMat));
                        jwala.position.set(Math.cos(ca) * (pillarX + 0.036), 0.26 + Math.sin(ca) * (pillarX + 0.036), archZ);
                        jwala.rotation.z = ca - Math.PI / 2;
                        altarGroup.add(jwala);
                    }

                    if (c < 12) {
                        const ba = ((c + 0.5) / 12) * Math.PI * 0.86 + Math.PI * 0.07;
                        const bead = shadowCasterHelper(new THREE.Mesh(archBeadGeo, carvedBronzeMat));
                        bead.position.set(Math.cos(ba) * (pillarX + 0.052), 0.26 + Math.sin(ba) * (pillarX + 0.052), archZ);
                        altarGroup.add(bead);
                    }
                }

                // Multi-Tier Temple Kalash Crest Finial & Filigree Aureole at Arch Apex
                const crownPts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(0.115, 0.0),
                    new THREE.Vector2(0.080, 0.035),
                    new THREE.Vector2(0.118, 0.095),
                    new THREE.Vector2(0.068, 0.145),
                    new THREE.Vector2(0.092, 0.175),
                    new THREE.Vector2(0.038, 0.215),
                    new THREE.Vector2(0.015, 0.255),
                    new THREE.Vector2(0.0, 0.295)
                ];
                const crownFinial = shadowCasterHelper(new THREE.Mesh(new THREE.LatheGeometry(crownPts, 36), brassMat));
                crownFinial.position.set(0, 0.26 + pillarX + 0.04, archZ);
                altarGroup.add(crownFinial);

                // 4. Two Swinging Sanctuary Temple Bells (Ghanta) Suspended by Interlocking Chain Links
                const bellPts = [
                    new THREE.Vector2(0.0, 0.0),
                    new THREE.Vector2(0.025, 0.0),
                    new THREE.Vector2(0.044, -0.025),
                    new THREE.Vector2(0.055, -0.052),
                    new THREE.Vector2(0.068, -0.105),
                    new THREE.Vector2(0.110, -0.184),
                    new THREE.Vector2(0.118, -0.204),
                    new THREE.Vector2(0.096, -0.198),
                    new THREE.Vector2(0.054, -0.102),
                    new THREE.Vector2(0.0, -0.042)
                ];
                const bellGeo = new THREE.LatheGeometry(bellPts, 36);
                const chainLinkGeo = new THREE.TorusGeometry(0.016, 0.0046, 8, 16);
                const bellPivots = [];
                for (const bSide of [-1, 1]) {
                    const bx = bSide * 0.72;
                    const by = 0.26 + Math.sqrt(Math.pow(pillarX - 0.125, 2) - 0.72 * 0.72);
                    const pivot = new THREE.Group();
                    pivot.position.set(bx, by, archZ);

                    const claspRing = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.007, 10, 18), carvedBronzeMat));
                    claspRing.position.y = -0.008;
                    pivot.add(claspRing);

                    for (let l = 0; l < 7; l++) {
                        const link = shadowCasterHelper(new THREE.Mesh(chainLinkGeo, antiqueBrassMat));
                        link.scale.set(0.78, 1.15, 1.0);
                        link.position.y = -0.026 - l * 0.021;
                        link.rotation.y = (l % 2) * (Math.PI / 2);
                        pivot.add(link);
                    }

                    const bellBody = shadowCasterHelper(new THREE.Mesh(bellGeo, brassMat));
                    bellBody.position.y = -0.165;
                    const bellCollar = shadowCasterHelper(new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.006, 8, 28), carvedBronzeMat));
                    bellCollar.rotation.x = Math.PI / 2;
                    bellCollar.position.y = -0.265;
                    const clapper = shadowCasterHelper(new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 12), carvedBronzeMat));
                    clapper.position.y = -0.358;

                    pivot.add(bellBody, bellCollar, clapper);
                    altarGroup.add(pivot);
                    bellPivots.push(pivot);
                }

                // 5. Floating Sanctum Embers & Subtle Rising Incense/Dhupa Motes
                const emberTex = createRadialGlowTexture('rgba(255, 244, 196, 1.0)', 'rgba(251, 191, 36, 0.40)', 'rgba(0, 0, 0, 0)');
                const sparkCount = 95;
                const sparkPos = new Float32Array(sparkCount * 3);
                const sparkVel = [];
                for (let s = 0; s < sparkCount; s++) {
                    sparkPos[s * 3] = (sRand() - 0.5) * 9.5;
                    sparkPos[s * 3 + 1] = (sRand() - 0.5) * 4.4;
                    sparkPos[s * 3 + 2] = (sRand() - 0.5) * 3.8 - 0.5;
                    sparkVel.push({
                        vy: 0.003 + sRand() * 0.006,
                        phase: sRand() * Math.PI * 2
                    });
                }
                const sparkGeo = new THREE.BufferGeometry();
                sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
                const sparkMat = new THREE.PointsMaterial({
                    color: 0xFBBF24,
                    map: emberTex,
                    size: 0.088,
                    transparent: true,
                    opacity: 0.80,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                });
                const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
                scene.add(sparkPoints);

                // Soft atmospheric temple incense drift rising gently above the lit oil flames
                const smokeTex = createRadialGlowTexture('rgba(255, 224, 185, 0.18)', 'rgba(217, 150, 96, 0.05)', 'rgba(0, 0, 0, 0)');
                const smokeCount = 16;
                const smokePos = new Float32Array(smokeCount * 3);
                const smokeVel = [];
                for (let k = 0; k < smokeCount; k++) {
                    smokePos[k * 3] = (sRand() - 0.5) * 1.15;
                    smokePos[k * 3 + 1] = 0.44 + sRand() * 1.48;
                    smokePos[k * 3 + 2] = (sRand() - 0.5) * 0.75 - 0.15;
                    smokeVel.push({ vy: 0.0022 + sRand() * 0.0026, phase: sRand() * Math.PI * 2 });
                }
                const smokeGeo = new THREE.BufferGeometry();
                smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
                const smokeMat = new THREE.PointsMaterial({
                    color: 0xFFDFC4,
                    map: smokeTex,
                    size: 0.42,
                    transparent: true,
                    opacity: 0.085,
                    depthWrite: false
                });
                const smokePoints = new THREE.Points(smokeGeo, smokeMat);
                altarGroup.add(smokePoints);

                // Responsive View Offset centering Architectural Sanctum over #h2StageHitbox
                let altarScale = 0.92;
                let altarBaseY = -0.24;
                const syncViewport = () => {
                    const hr = h2Hero.getBoundingClientRect();
                    const hb = hitbox3d.getBoundingClientRect();
                    const w = Math.max(1, hr.width);
                    const h = Math.max(1, hr.height);
                    renderer.setSize(w, h, false);
                    camera.aspect = w / h;
                    const cx = hb.left - hr.left + hb.width * 0.5;
                    const cy = hb.top - hr.top + hb.height * 0.50;
                    const offX = w * 0.5 - cx;
                    const offY = h * 0.5 - cy;
                    camera.setViewOffset(w, h, offX, offY, w, h);
                    camera.updateProjectionMatrix();

                    const vFovRad = (camera.fov * Math.PI) / 180;
                    const camDist = Math.hypot(camera.position.x, camera.position.y - 0.05, camera.position.z);
                    const pxPerUnit = h / (2 * camDist * Math.tan(vFovRad * 0.5));
                    const targetFill = window.innerWidth <= 1024 ? 0.80 : 0.84;
                    const fitScale = Math.min(
                        (hb.width * targetFill) / (2.92 * pxPerUnit),
                        (hb.height * targetFill) / (3.10 * pxPerUnit)
                    );
                    const maxScale = window.innerWidth <= 540 ? 0.42 : window.innerWidth <= 1024 ? 0.48 : 0.92;
                    altarScale = Math.max(0.24, Math.min(maxScale, fitScale));
                    altarBaseY = 0.05 - 0.32 * altarScale;
                    altarGroup.scale.setScalar(altarScale);
                };
                syncViewport();
                window.addEventListener('resize', syncViewport);
                if ('ResizeObserver' in window) {
                    const ro = new ResizeObserver(syncViewport);
                    ro.observe(h2Hero);
                    ro.observe(hitbox3d);
                }

                let t = 0;
                let bellAngle = 0;
                let bellVel = 0;
                const renderLoop = () => {
                    t += 0.016;
                    const cfg = moodConfigs[currentMood];

                    // Smooth mood transitions on lights & embers
                    keyLight.color.lerp(new THREE.Color(cfg.keyColor), 0.06);
                    rimLight.color.lerp(new THREE.Color(cfg.rimColor), 0.06);
                    sparkMat.color.lerp(new THREE.Color(cfg.particleHex), 0.06);

                    const idleDrift = (!isDragging && !reducedMotion) ? Math.sin(t * 0.45) * 0.24 : 0;
                    const parallaxX = pointerNormY * 0.06;
                    const parallaxY = pointerNormX * 0.10;
                    currentRotX += (targetRotX + parallaxX - currentRotX) * 0.08;
                    currentRotY += (targetRotY + idleDrift + parallaxY - currentRotY) * 0.08;

                    altarGroup.rotation.x = currentRotX;
                    altarGroup.rotation.y = currentRotY;
                    altarGroup.position.y = altarBaseY + (reducedMotion ? 0 : Math.sin(t * 1.25) * 0.020 * altarScale);

                    // Pendulum physics for Hanging Sanctuary Bells
                    bellVel += (-bellAngle * 0.065 - bellVel * 0.045 - dragVelocityX * 0.45);
                    bellAngle += bellVel;
                    dragVelocityX *= 0.82;
                    const breeze = reducedMotion ? 0 : Math.sin(t * 1.8) * 0.025;
                    bellPivots.forEach((bp, idx) => {
                        bp.rotation.z = bellAngle + breeze * (idx === 0 ? 1 : -1);
                    });

                    // Dynamic volumetric ghee flames & real flickering sanctum radiance
                    const fTarget = cfg.flameScale;
                    const diyaPulse = reducedMotion ? 0 : (Math.sin(t * 9.4) * 0.28 + Math.sin(t * 17.3) * 0.14);
                    diyaGlowLight.intensity = 2.35 + diyaPulse + (currentMood === 'agni' ? 0.85 : 0);
                    bowlReflectLight.intensity = 0.68 + diyaPulse * 0.35;
                    mirrorWaterMat.bumpScale = reducedMotion ? 0.0055 : (0.005 + 0.0018 * Math.sin(t * 2.1));

                    for (const fl of flames) {
                        const flicker = reducedMotion ? 1 : (0.94 + 0.11 * Math.sin(t * 10.5 + fl.phase) + 0.05 * Math.cos(t * 18.2 + fl.phase));
                        fl.group.scale.set(fTarget * 0.96, fTarget * flicker, fTarget * 0.96);
                        fl.mat.uniforms.uTime.value = reducedMotion ? 0 : t;
                        fl.mat.uniforms.uIntensity.value = fTarget;
                        fl.halo.material.opacity = 0.42 + 0.12 * Math.sin(t * 11.5 + fl.phase);
                        fl.core.material.opacity = 0.56 + 0.14 * Math.cos(t * 14.0 + fl.phase);
                    }

                    // Floating sanctum embers & lazy incense drift
                    if (!reducedMotion) {
                        const arr = sparkGeo.attributes.position.array;
                        const sMult = currentMood === 'agni' ? 1.65 : 1.0;
                        for (let i = 0; i < sparkCount; i++) {
                            arr[i * 3 + 1] += sparkVel[i].vy * sMult;
                            arr[i * 3] += Math.sin(t * 1.4 + sparkVel[i].phase) * 0.002;
                            if (arr[i * 3 + 1] > 2.4) {
                                arr[i * 3 + 1] = -2.2;
                                arr[i * 3] = (sRand() - 0.5) * 9.5;
                            }
                        }
                        sparkGeo.attributes.position.needsUpdate = true;

                        const sArr = smokeGeo.attributes.position.array;
                        for (let k = 0; k < smokeCount; k++) {
                            sArr[k * 3 + 1] += smokeVel[k].vy;
                            sArr[k * 3] += Math.sin(t * 0.85 + smokeVel[k].phase + sArr[k * 3 + 1] * 2.1) * 0.0018;
                            if (sArr[k * 3 + 1] > 1.95) {
                                sArr[k * 3 + 1] = 0.38;
                                sArr[k * 3] = (sRand() - 0.5) * 1.1;
                            }
                        }
                        smokeGeo.attributes.position.needsUpdate = true;
                    }

                    renderer.render(scene, camera);
                    requestAnimationFrame(renderLoop);
                };
                requestAnimationFrame(renderLoop);
                webglReady = true;
            } catch (e) {
                webglReady = false;
            }
        }
        if (!webglReady) {
            run2DFallback3D();
        }
    }
}

// 6. Home 2: 3-Slide Hero Content + Arch Image Auto-Carousel (5s per slide)
function initHeroSlideshow() {
    const hero = document.getElementById('h1HeroSlider');
    if (!hero) return;

    const copyWrap = document.getElementById('h1HeroSlideCopy');
    const eyebrowEl = document.getElementById('h1SlideEyebrow');
    const titleEl = document.getElementById('h1SlideTitle');
    const descEl = document.getElementById('h1SlideDesc');
    const ribbonLabelEl = document.getElementById('h1RibbonLabel');
    const ribbonTimeEl = document.getElementById('h1RibbonTime');
    const dots = hero.querySelectorAll('[data-h1-slide]');
    const archImages = hero.querySelectorAll('[data-arch-slide]');

    const slides = [
        {
            icon: 'fa-sun',
            eyebrow: 'Verified Vedic Acharyas & Sealed Samagri',
            title: 'Sacred Rituals Performed With <span class="text-accent">Vedic Precision</span>',
            desc: 'Reserve Pathashala-certified priests matched to your regional tradition, language, and Shubh Muhurat — complete with pure temple-grade Samagri delivered to your doorstep.',
            ribbonLabel: "Today's Abhijit Muhurat",
            ribbonTime: '11:48 AM – 12:36 PM'
        },
        {
            icon: 'fa-users',
            eyebrow: '420+ Pathashala Certified Scholars',
            title: 'Experienced Priests Matched to Your <span class="text-accent">Lineage &amp; Tradition</span>',
            desc: 'Every VedaSetu Acharya is vetted across Rig, Yajur, and Sama Veda shakhas for punctual Sankalpa, authentic mantra intonation, and guided home ceremonies.',
            ribbonLabel: 'Next Acharya Window',
            ribbonTime: '06:00 AM – 09:30 AM'
        },
        {
            icon: 'fa-box',
            eyebrow: 'Zero-Haggle Sealed Samagri Kits',
            title: 'Temple-Grade Samagri Delivered <span class="text-accent">Fresh &amp; Sealed</span>',
            desc: 'Skip last-minute bazaar errands with curated Gaushala Bilona ghee, pure sandalwood, Bhimseni camphor, and brass ritual items pre-packed cleanly for your pooja.',
            ribbonLabel: 'Samagri Purity Standard',
            ribbonTime: '100% Pure & Sealed'
        }
    ];

    let activeIdx = 0;
    let swapTimer = null;
    let autoInterval = null;

    function restartProgressDot(idx) {
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            dot.setAttribute('aria-selected', 'false');
            if (i === idx) {
                void dot.offsetWidth;
                dot.classList.add('active');
                dot.setAttribute('aria-selected', 'true');
            }
        });
    }

    function applySlide(idx) {
        const nextIdx = (idx + slides.length) % slides.length;
        const s = slides[nextIdx];
        activeIdx = nextIdx;

        archImages.forEach(img => {
            img.classList.toggle('is-active', parseInt(img.dataset.archSlide, 10) === nextIdx);
        });
        restartProgressDot(nextIdx);

        if (swapTimer) clearTimeout(swapTimer);
        if (copyWrap) copyWrap.classList.add('is-swapping');

        swapTimer = setTimeout(() => {
            if (eyebrowEl) {
                eyebrowEl.innerHTML = `<i class="fa-solid ${s.icon}" aria-hidden="true"></i> <span>${s.eyebrow}</span>`;
            }
            if (titleEl) titleEl.innerHTML = s.title;
            if (descEl) descEl.textContent = s.desc;
            if (ribbonLabelEl) ribbonLabelEl.textContent = s.ribbonLabel;
            if (ribbonTimeEl) ribbonTimeEl.textContent = s.ribbonTime;
            if (copyWrap) copyWrap.classList.remove('is-swapping');
        }, 210);
    }

    function startAutoRotate() {
        if (autoInterval) clearInterval(autoInterval);
        autoInterval = setInterval(() => {
            applySlide(activeIdx + 1);
        }, 5000);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.dataset.h1Slide, 10);
            if (idx === activeIdx) return;
            applySlide(idx);
            startAutoRotate();
        });
    });

    startAutoRotate();
}

// 7. Coming Soon Page Animated Sacred Ember & Interactive Spotlight Background
function initComingSoonBg() {
    const stage = document.getElementById('comingSoonStage');
    const canvas = document.getElementById('comingBgCanvas');
    if (!stage || !canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia && window.matchMedia('(hover: hover)').matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;

    function resize() {
        const rect = stage.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = Math.max(1, rect.width);
        h = Math.max(1, rect.height);
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    if (fine && !reduced) {
        stage.addEventListener('mousemove', (e) => {
            const rect = stage.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / w;
            const ny = (e.clientY - rect.top) / h;
            stage.style.setProperty('--cx', `${(nx * 100).toFixed(1)}%`);
            stage.style.setProperty('--cy', `${(ny * 100).toFixed(1)}%`);
            mouseOffsetX = (nx - 0.5) * 18;
            mouseOffsetY = (ny - 0.5) * 12;
        });
    }

    const particles = Array.from({ length: 58 }, (_, idx) => ({
        x: Math.random(),
        y: Math.random(),
        r: 1.4 + (idx % 4) * 0.85,
        vy: 0.00022 + Math.random() * 0.00045,
        swayAmp: 0.00025 + Math.random() * 0.0003,
        phase: Math.random() * Math.PI * 2,
        warmGold: idx % 3 !== 0,
        alpha: 0.25 + (idx % 5) * 0.11
    }));

    let tick = 0;
    function drawFrame() {
        ctx.clearRect(0, 0, w, h);
        const isDark = document.documentElement.classList.contains('dark');
        tick += 0.018;

        for (const p of particles) {
            if (!reduced) {
                p.y -= p.vy;
                p.x += Math.sin(tick + p.phase) * p.swayAmp;
                if (p.y < -0.05) {
                    p.y = 1.05;
                    p.x = Math.random();
                }
            }
            const px = p.x * w + mouseOffsetX * (p.r * 0.4);
            const py = p.y * h + mouseOffsetY * (p.r * 0.4);
            const pulse = 0.72 + 0.28 * Math.sin(tick * 1.8 + p.phase);
            const a = p.alpha * pulse * (isDark ? 1.0 : 0.65);

            const colorRGB = p.warmGold
                ? (isDark ? '251, 191, 36' : '180, 83, 9')
                : (isDark ? '248, 113, 113' : '122, 28, 36');

            const rg = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.4);
            rg.addColorStop(0, `rgba(${colorRGB}, ${(a * 0.95).toFixed(2)})`);
            rg.addColorStop(0.4, `rgba(${colorRGB}, ${(a * 0.38).toFixed(2)})`);
            rg.addColorStop(1, `rgba(${colorRGB}, 0)`);

            ctx.fillStyle = rg;
            ctx.beginPath();
            ctx.arc(px, py, p.r * 3.4, 0, Math.PI * 2);
            ctx.fill();
        }

        if (!reduced) {
            requestAnimationFrame(drawFrame);
        }
    }
    drawFrame();
}

/* ---- Global Exports ---- */
window.toggleTheme = toggleDark;
window.toggleDark = toggleDark;
window.toggleDir = toggleRTL;
window.toggleRTL = toggleRTL;
window.togglePasswordVisibility = togglePasswordVisibility;
window.initAuthPage = function () {
    updateDarkIcons();
    updateRTLIndicators();
};

/* ---- Bootstrap On DOM Ready ---- */
document.addEventListener('DOMContentLoaded', () => {
    updateDarkIcons();
    updateRTLIndicators();

    const page = getCurrentPage();
    const standalonePages = ['login.html', 'signup.html', '404.html', 'coming-soon.html', 'dashboard.html'];

    if (!standalonePages.includes(page)) {
        renderNavbar();
        renderFooter();
        renderBackToTop();
    }

    initFAQ();
    initResponsiveTables();
    initScrollReveal();
    initCounters();
    initSupplementalSections();
    initHeroSlideshow();
    initComingSoonBg();
});
