/**
 * ORAAB Router
 * Minimal hash-based router with RBAC
 */
const routes = {
    'home': { component: () => { if (!window.homePage) throw new Error('homePage not loaded'); return window.homePage.render(); }, public: true },
    'dashboard': { component: () => window.router.renderDashboard(), auth: true },
    'candidates': { component: () => { if (!window.recruitmentDashboard) throw new Error('recruitmentDashboard not loaded'); return window.recruitmentDashboard.render(); }, auth: true, roles: ['RECRUITMENT_AGENCY', 'SUPER_ADMIN'] },
    'appointments': { component: () => { if (!window.medicalDashboard) throw new Error('medicalDashboard not loaded'); return window.medicalDashboard.render(); }, auth: true, roles: ['MEDICAL_STAFF', 'DOCTOR', 'SUPER_ADMIN'] },
    'system': { component: () => { if (!window.oraabDashboard) throw new Error('oraabDashboard not loaded'); return window.oraabDashboard.render(); }, auth: true, roles: ['ORAAB_ADMIN', 'SUPER_ADMIN'] },
    'verify': { component: () => { if (!window.verifyPage) throw new Error('verifyPage not loaded'); return window.verifyPage.render(); }, public: true }
    // Suppression de la route 'login'
};

const router = {
    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute();
    },

    handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const [path, query] = hash.split('?');

        let route = routes[path];

        // Handle dynamic routes like verify/:hash
        if (!route && path.startsWith('verify/')) {
            route = routes['verify'];
        }

        if (!route) {
            window.location.hash = auth.isAuthenticated() ? '#dashboard' : '#home';
            return;
        }

        // Auth Guard
        if (route.auth && !auth.isAuthenticated()) {
            window.location.hash = '#home';
            return;
        }

        // Redirect logged in users away from home
        if (path === 'home' && auth.isAuthenticated()) {
            window.location.hash = '#dashboard';
            return;
        }

        // RBAC Guard
        if (route.roles && !route.roles.includes(auth.getRole())) {
            console.warn('Access Denied: Role mismatch');
            window.location.hash = '#dashboard';
            return;
        }

        this.render(route);
    },

    renderDashboard() {
        const role = auth.getRole();
        switch (role) {
            case 'RECRUITMENT_AGENCY':
                return window.recruitmentDashboard.render();
            case 'MEDICAL_STAFF':
            case 'DOCTOR':
                return window.medicalDashboard.render();
            case 'ORAAB_ADMIN':
            case 'SUPER_ADMIN':
                return window.oraabDashboard.render();
            default:
                return `<div class="p-8 text-center">Unauthorized Role: ${role}</div>`;
        }
    },

    async render(route) {
        const app = document.getElementById('app');
        const loader = document.getElementById('initial-loader');

        // Hide initial loader on first route
        if (loader) loader.classList.add('hidden');

        // Render main layout if authenticated and not on a public landing page
        const isPublicPage = ['home'].includes(window.location.hash.slice(1)) || window.location.hash.startsWith('#verify');

        try {
            const content = await this.waitForComponent(route);
            if (auth.isAuthenticated() && !isPublicPage) {
                app.innerHTML = window.layout.render(content);
                window.layout.init(); // Initialize sidebar toggles etc.
            } else {
                app.innerHTML = content;
            }
        } catch (error) {
            console.error('Routing error:', error);
            app.innerHTML = `<div class="p-8 text-center text-rose-500">Failed to load page: ${error.message}</div>`;
        }
    },

    async waitForComponent(route, retries = 5) {
        for (let i = 0; i < retries; i++) {
            try {
                return await route.component();
            } catch (e) {
                if (i === retries - 1) throw e;
                await new Promise(r => setTimeout(r, 100 * (i + 1))); // Exponential backoff
            }
        }
    }
};

window.router = router;
