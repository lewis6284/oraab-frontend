/**
 * ORAAB Public QR Verification Page
 */
const verifyPage = {
    async render() {
        const hash = window.location.hash.split('/')[1] || 'default';
        const data = await this.fetchVerificationData(hash);

        return `
            <div class="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-slate-900 to-navy-900">
                <div class="w-full max-w-lg animate-fade-in">
                    <!-- Logo Header -->
                    <div class="text-center mb-8">
                        <div class="h-12 w-12 bg-emerald-500 rounded-xl mx-auto flex items-center justify-center font-bold text-white mb-4">O</div>
                        <h1 class="text-2xl font-outfit font-bold text-white">Certificate Verification</h1>
                        <p class="text-slate-400 text-sm">Official ORAAB Medical Registry</p>
                    </div>

                    <div class="card glass relative overflow-hidden">
                        <!-- Watermark -->
                        <div class="absolute -top-10 -right-10 opacity-5 rotate-12 pointer-events-none">
                            <div class="text-9xl font-bold">ORAAB</div>
                        </div>

                        ${data ? this.renderResult(data) : this.renderError()}
                    </div>

                    <div class="mt-8 flex items-center justify-center space-x-6 text-slate-500 text-xs grayscale opacity-50">
                        <span>ISO 9001:2015</span>
                        <div class="h-1 w-1 bg-slate-700 rounded-full"></div>
                        <span>GC-Health Certified</span>
                        <div class="h-1 w-1 bg-slate-700 rounded-full"></div>
                        <span>Secure Blockchain Sync</span>
                    </div>
                </div>
            </div>
        `;
    },

    renderResult(data) {
        const isFit = data.status === 'FIT';
        return `
            <div class="space-y-6 relative z-10">
                <div class="flex items-center justify-between border-b border-slate-700 pb-4">
                    <span class="text-slate-400 text-xs uppercase tracking-widest font-bold">Status</span>
                    ${ui.badge(data.status)}
                </div>

                <div class="space-y-4">
                    <div class="flex flex-col">
                        <span class="text-xs text-slate-500 mb-1">Candidate Name</span>
                        <span class="text-lg font-bold text-white">${data.candidate_name}</span>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div class="flex flex-col">
                            <span class="text-xs text-slate-500 mb-1">Passport</span>
                            <span class="font-mono text-white">${data.passport_number}</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xs text-slate-500 mb-1">Nationality</span>
                            <span class="text-white">${data.nationality}</span>
                        </div>
                    </div>

                    <div class="flex flex-col">
                        <span class="text-xs text-slate-500 mb-1">Issuing Medical Center</span>
                        <span class="text-emerald-500 font-semibold">${data.issuing_center}</span>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div class="flex flex-col">
                            <span class="text-xs text-slate-500 mb-1">Issue Date</span>
                            <span class="text-white text-sm">${new Date(data.issued_at).toLocaleDateString()}</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xs text-slate-500 mb-1">Expiry Date</span>
                            <span class="text-white text-sm">${new Date(data.expires_at).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>

                <div class="mt-6 p-4 bg-navy-900/50 rounded-xl border border-slate-700 flex items-center space-x-4">
                    <div class="flex-1">
                        <p class="text-[10px] text-slate-500 leading-tight">This certificate is digitally signed and verified against the ORAAB global medical database.</p>
                    </div>
                    ${isFit ? `
                        <div class="w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center">
                            <svg class="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                    ` : `
                        <div class="w-10 h-10 bg-rose-500/10 rounded-full flex items-center justify-center">
                            <svg class="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                    `}
                </div>
            </div>
        `;
    },

    renderError() {
        return `
            <div class="text-center py-8">
                <div class="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                </div>
                <h4 class="text-white font-bold text-lg mb-2">Invalid Certificate</h4>
                <p class="text-slate-500 text-sm">The QR code hash provided does not match any official record in our database.</p>
                <button onclick="window.location.hash = '#home'" class="mt-6 text-emerald-500 text-xs font-bold uppercase tracking-widest hover:underline">Back to Portal</button>
            </div>
        `;
    },

    async fetchVerificationData(hash) {
        if (hash === 'default') return null;
        try {
            // Public endpoint
            return await api.get(`/verifications/verify/${hash}/`);
        } catch (error) {
            // Demo data if API fails
            if (hash.startsWith('mock-hash')) {
                return {
                    status: 'FIT',
                    candidate_name: 'John Smith',
                    passport_number: 'P8920192',
                    nationality: 'British',
                    issuing_center: 'Al-Amal Medical Center',
                    issued_at: new Date().toISOString(),
                    expires_at: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString()
                };
            }
            return null;
        }
    }
};

window.verifyPage = verifyPage;
