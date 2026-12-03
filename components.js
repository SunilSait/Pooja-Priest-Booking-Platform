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
    initScrollReveal();
    initCounters();
});
