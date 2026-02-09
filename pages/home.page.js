/**
 * ORAAB Home Page (MCappointment Style)
 * Integrated landing page and login portal
 */
const homePage = {
    render() {
        return `
            <div class="bg-darkbg min-h-screen text-white font-sans overflow-x-hidden flex flex-col relative bg-mesh">
                <!-- Background Graphics -->
                <div class="absolute right-0 top-[15%] w-[500px] h-[500px] border-[30px] border-accentGreen border-l-transparent border-b-transparent rounded-full rotate-45 translate-x-1/2 opacity-20 pointer-events-none"></div>
                
                <!-- Navigation -->
                <nav class="flex justify-between items-center px-6 py-4 glass border-b border-white/5 z-50 sticky top-0">
                    <div class="flex items-center gap-3">
                        <div class="flex flex-col leading-none">
                            <span class="text-[10px] text-right text-slate-400">وافد</span>
                            <span class="font-bold text-xl tracking-tight text-white">MCappointment</span>
                        </div>
                        <div class="flex items-center">
                            <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L14.5 9H22L16 13.5L18.5 21L12 16.5L5.5 21L8 13.5L2 9H9.5L12 2Z" fill="#DA291C" stroke="white" stroke-width="0.5"/>
                                <circle cx="12" cy="12" r="3" fill="#00904A" />
                            </svg>
                        </div>
                    </div>
                    
                    <div class="flex items-center space-x-4">
                        <button onclick="homePage.toggleLogin()" class="btn btn-primary glass-emerald border-accentGreen/20 text-accentGreen hover:bg-accentGreen hover:text-white px-6">
                            Portal Login
                        </button>
                    </div>
                </nav>

                <!-- Hero Section -->
                <main class="flex-grow px-6 py-12 lg:py-24 max-w-7xl mx-auto w-full relative z-10">
                    <div class="grid lg:grid-cols-2 gap-16 items-center">
                        <div class="space-y-8 animate-fade-in">
                            <div class="inline-flex items-center space-x-2 bg-accentGreen/10 px-3 py-1 rounded-full border border-accentGreen/20">
                                <span class="w-2 h-2 bg-accentGreen rounded-full animate-pulse"></span>
                                <span class="text-xs font-bold text-accentGreen uppercase tracking-widest">Official GC-Health Portal</span>
                            </div>
                            <h1 class="text-5xl lg:text-7xl font-outfit font-bold leading-tight">
                                Welcome to <span class="text-accentGreen">MCappointment</span>
                            </h1>
                            <p class="text-slate-400 text-lg max-w-lg leading-relaxed">
                                MCappointment is the centralized health platform for individuals seeking employment or residency in the Gulf Cooperation Council (GCC) States.
                            </p>
                            <div class="flex flex-wrap gap-4 pt-4">
                                <button onclick="homePage.toggleLogin()" class="btn btn-primary py-4 px-8 text-lg rounded-2xl shadow-2xl shadow-emerald-500/20">
                                    Get Started
                                </button>
                                <button class="btn glass py-4 px-8 rounded-2xl border-white/10 hover:bg-white/5">
                                    Learn More
                                </button>
                            </div>
                        </div>

                        <!-- Login Section (Integrated) -->
                        <div id="login-container" class="animate-fade-in">
                            <div class="card glass p-8 lg:p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden">
                                <!-- Subtle mesh inside card -->
                                <div class="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>
                                
                                <div class="relative z-10">
                                    <h2 class="text-2xl font-outfit font-bold mb-2">Member Login</h2>
                                    <p class="text-slate-500 text-sm mb-8">Access the medical management dashboard</p>

                                    <form onsubmit="homePage.handleLogin(event)" class="space-y-6">
                                        <div class="space-y-2">
                                            <label class="text-xs uppercase tracking-widest font-bold text-slate-400">Username</label>
                                            <input type="text" id="home-username" required class="input-field py-4 bg-navy-900/50 border-white/10 focus:border-accentGreen" placeholder="Agency or Staff ID">
                                        </div>
                                        <div class="space-y-2">
                                            <label class="text-xs uppercase tracking-widest font-bold text-slate-400">Password</label>
                                            <input type="password" id="home-password" required class="input-field py-4 bg-navy-900/50 border-white/10 focus:border-accentGreen" placeholder="••••••••">
                                        </div>
                                        
                                        <button type="submit" id="home-login-btn" class="w-full btn btn-primary py-4 rounded-xl text-lg font-bold">
                                            Sign In to Portal
                                        </button>
                                    </form>
                                    
                                    <div id="home-login-error" class="mt-4 p-4 glass-emerald bg-rose-500/10 border-rose-500/20 rounded-xl text-rose-500 text-sm hidden"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Options Cards (As per User Design) -->
                    <div class="grid md:grid-cols-2 gap-8 mt-24">
                        <div class="card bg-white text-darkbg hover-lift p-8 rounded-3xl group">
                            <div class="w-14 h-14 bg-cardicon rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-rose-900/20 group-hover:rotate-6 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold mb-4">Medical Examinations</h3>
                            <p class="text-slate-500 mb-8 leading-relaxed">Book your health check-up appointment or view your test results securely through our portal.</p>
                            <div class="space-y-3">
                                <button onclick="window.location.hash = '#home'" class="w-full bg-btnDark text-white py-4 rounded-xl font-bold hover:bg-black transition-colors">Book Appointment</button>
                                <button onclick="window.location.hash = '#home'" class="w-full border border-slate-200 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-50 transition-colors">View Medical Reports</button>
                            </div>
                        </div>

                        <div class="card bg-white text-darkbg hover-lift p-8 rounded-3xl group">
                            <div class="w-14 h-14 bg-cardicon rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-rose-900/20 group-hover:rotate-6 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold mb-4">Medical Centers</h3>
                            <p class="text-slate-500 mb-8 leading-relaxed">Apply for MCappointment medical centers accreditation or check your accreditation status online.</p>
                            <div class="space-y-3">
                                <button onclick="window.location.hash = '#home'" class="w-full bg-btnDark text-white py-4 rounded-xl font-bold hover:bg-black transition-colors">Apply Accreditation</button>
                                <button onclick="window.location.hash = '#home'" class="w-full border border-slate-200 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-50 transition-colors">Medical Centers List</button>
                            </div>
                        </div>
                    </div>
                </main>

                <!-- Footer (As per User Design) -->
                <footer class="bg-black/20 backdrop-blur-sm border-t border-white/5 py-12 mt-24">
                    <div class="max-w-7xl mx-auto px-6 flex flex-col items-center space-y-8">
                        <div class="flex items-center gap-4">
                            <div class="text-right text-xs leading-tight text-white border-r border-slate-700 pr-4">
                                <p class="font-bold">مجلس الصحة</p>
                                <p class="text-slate-500">لدول مجلس التعاون</p>
                                <p class="text-[8px] tracking-[0.2em] text-slate-600 uppercase">Gulf Health Council</p>
                            </div>
                            <div class="flex items-center">
                                <div class="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center">
                                    <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="#C5A96F" stroke-width="1.5"/>
                                        <path d="M12 6L14 10H18L15 13L16 17L12 15L8 17L9 13L6 10H10L12 6Z" fill="#DA291C"/>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div class="flex space-x-8">
                            <a href="#" class="text-slate-500 hover:text-white transition-colors">Instagram</a>
                            <a href="#" class="text-slate-500 hover:text-white transition-colors">Facebook</a>
                            <a href="#" class="text-slate-500 hover:text-white transition-colors">Twitter</a>
                            <a href="#" class="text-slate-500 hover:text-white transition-colors">YouTube</a>
                        </div>

                        <p class="text-[10px] text-slate-600 font-bold uppercase tracking-[0.3em]">
                            © 2026 Gulf Health Council • All rights reserved
                        </p>
                    </div>
                </footer>
            </div>
        `;
    },

    toggleLogin() {
        const el = document.getElementById('login-container');
        el.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('home-username').focus();
    },

    async handleLogin(event) {
        event.preventDefault();
        const btn = document.getElementById('home-login-btn');
        const errorEl = document.getElementById('home-login-error');
        const username = document.getElementById('home-username').value;
        const password = document.getElementById('home-password').value;

        btn.disabled = true;
        btn.innerHTML = `
            <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span class="ml-2">Verifying Credentials...</span>
        `;
        errorEl.classList.add('hidden');

        try {
            await auth.login(username, password);
            ui.showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.hash = '#dashboard';
            }, 1000);
        } catch (error) {
            console.error('Login error:', error);
            errorEl.textContent = error.detail || 'Invalid username or password. Please check your credentials.';
            errorEl.classList.remove('hidden');
            btn.disabled = false;
            btn.innerHTML = 'Sign In to Portal';
        }
    }
};

window.homePage = homePage;
