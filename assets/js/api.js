/**
 * ORAAB API Client
 * Simplified Fetch wrapper with base URL and auth headers
 */
const API_BASE_URL = 'http://localhost:8000/api'; // Adjust to your local backend URL

const api = {
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        
        // Add auth token if available
        const token = localStorage.getItem('oraab_access_token');
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        try {
            const response = await fetch(url, { ...options, headers });
            
            // Handle 401 Unauthorized (Token expired)
            if (response.status === 401) {
                // Potential refresh token logic here
                // For now, logout and redirect to login
                if (!url.includes('/auth/login/')) {
                    auth.logout();
                }
            }

            if (!response.ok) {
                const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
                throw error;
            }

            // Return empty for 204 No Content
            if (response.status === 204) return null;

            return await response.json();
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error);
            throw error;
        }
    },

    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    },

    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data),
        });
    },

    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
};

window.api = api;
