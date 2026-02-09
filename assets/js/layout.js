/**
 * ORAAB Layout
 * Main dashboard shell
 */
const layout = {
    render(content) {
        const user = auth.getUser();
        const role = auth.getRole();

        return `
            <div class="flex h-screen bg-navy-900 bg-mesh overflow-hidden">
                <!-- Sidebar -->
                <aside id="sidebar" class="w-64 glass border-r border-slate-800 transition-all duration-300 z-40 lg:translate-x-0 -translate-x-full fixed lg:relative h-full">
                    <div class="flex flex-col h-full">
                        <div class="p-6">
                            <div class="flex items-center space-x-3">
                                <div class="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-white">O</div>
                                <span class="text-xl font-outfit font-bold text-white tracking-tight">ORAAB</span>
                            </div>
                        </div>

                        <nav class="flex-1 px-4 space-y-1 overflow-y-auto">
                            ${this.navItem('dashboard', 'Dashboard', 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6')}
                            
                            ${role === 'RECRUITMENT_AGENCY' ? this.navItem('candidates', 'My Candidates', 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z') : ''}
                            
                            ${['MEDICAL_STAFF', 'DOCTOR'].includes(role) ? this.navItem('appointments', 'Appointments', 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z') : ''}
                            
                            ${['ORAAB_ADMIN', 'SUPER_ADMIN'].includes(role) ? this.navItem('system', 'System Health', 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z') : ''}
                        </nav>

                        <div class="p-4 border-t border-slate-800">
                            <div class="flex items-center space-x-3 px-2 mb-4">
                                <div class="w-10 h-10 rounded-full bg-navy-700 flex items-center justify-center text-emerald-500 font-bold">
                                    ${user?.username?.charAt(0).toUpperCase()}
                                </div>
                                <div class="flex-1 min-w-0">
                                    <p class="text-sm font-medium text-white truncate">${user?.username}</p>
                                    <p class="text-xs text-slate-400 truncate">${role.replace('_', ' ')}</p>
                                </div>
                            </div>
                            <button onclick="auth.logout()" class="flex items-center space-x-3 w-full px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </aside>

                <!-- Main Content -->
                <main class="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                    <!-- Top Navbar -->
                    <header class="h-16 glass border-b border-slate-800 flex items-center justify-between px-6 lg:px-8">
                        <button onclick="layout.toggleSidebar()" class="lg:hidden text-slate-400 hover:text-white">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </button>
                        <h2 id="page-title" class="text-lg font-outfit font-semibold text-white">Dashboard</h2>
                        <div class="flex items-center space-x-4">
                            <div class="h-8 w-8 rounded-full bg-navy-800 border border-slate-700 flex items-center justify-center relative">
                                <div class="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-navy-800"></div>
                                <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                            </div>
                        </div>
                    </header>

                    <!-- Page Container -->
                    <div id="page-content" class="flex-1 overflow-y-auto p-6 lg:p-8 animate-fade-in">
                        ${content}
                    </div>
                </main>
            </div>
        `;
    },

    navItem(hash, label, icon) {
        const isActive = window.location.hash === `#${hash}` || (!window.location.hash && hash === 'dashboard');
        return `
            <a href="#${hash}" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"></path></svg>
                <span class="font-medium">${label}</span>
            </a>
        `;
    },

    init() {
        // Set page title based on hash
        const hash = window.location.hash.slice(1) || 'dashboard';
        const titleMap = {
            'dashboard': 'Dashboard Overview',
            'candidates': 'Candidate Management',
            'appointments': 'Daily Appointments',
            'system': 'System Health & Maintenance',
            'verify': 'Certificate Verification'
        };
        const titleEl = document.getElementById('page-title');
        if (titleEl) titleEl.textContent = titleMap[hash] || 'Dashboard';
    },

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('-translate-x-full');
    }
};

window.layout = layout;
