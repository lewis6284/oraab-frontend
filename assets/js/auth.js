/**
 * ORAAB Auth Service
 * Manages JWT tokens and user state
 */
const auth = {
    user: null,

    init() {
        this.loadUser();
    },

    async login(username, password) {
        try {
            const data = await api.post('/auth/login/', { username, password });

            localStorage.setItem('oraab_access_token', data.access);
            localStorage.setItem('oraab_refresh_token', data.refresh);

            // In a real app, we'd fetch the user profile here
            // For now, let's decode the token or use a mock profile based on username
            this.user = this.decodeToken(data.access);
            localStorage.setItem('oraab_user', JSON.stringify(this.user));

            return this.user;
        } catch (error) {
            throw error;
        }
    },

    logout() {
        localStorage.removeItem('oraab_access_token');
        localStorage.removeItem('oraab_refresh_token');
        localStorage.removeItem('oraab_user');
        this.user = null;
        window.location.hash = '#home';
    },

    loadUser() {
        const userData = localStorage.getItem('oraab_user');
        if (userData) {
            this.user = JSON.parse(userData);
        }
    },

    isAuthenticated() {
        return !!localStorage.getItem('oraab_access_token');
    },

    getUser() {
        return this.user;
    },

    getRole() {
        return this.user ? this.user.role : null;
    },

    // Simplified token decoder (JWT)
    decodeToken(token) {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));

            const payload = JSON.parse(jsonPayload);
            // Mock role assignment if not in payload for demo purposes
            // In production, the backend should include 'role' in the JWT payload
            return {
                id: payload.user_id,
                username: payload.username || 'User',
                role: payload.role || this.inferRoleFromUsername(payload.username)
            };
        } catch (e) {
            return null;
        }
    },

    inferRoleFromUsername(username) {
        if (!username) return 'RECRUITMENT_AGENCY';
        const u = username.toLowerCase();
        if (u.includes('admin')) return 'ORAAB_ADMIN';
        if (u.includes('doctor')) return 'DOCTOR';
        if (u.includes('staff')) return 'MEDICAL_STAFF';
        if (u.includes('super')) return 'SUPER_ADMIN';
        return 'RECRUITMENT_AGENCY';
    }
};

window.auth = auth;
auth.init();
