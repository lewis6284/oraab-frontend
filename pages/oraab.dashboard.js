/**
 * ORAAB Administrative Dashboard
 */
const oraabDashboard = {
    async render() {
        const stats = await this.fetchSystemStats();

        return `
            <div class="space-y-8">
                <!-- System Health Header -->
                <div class="flex items-center justify-between">
                    <div>
                        <h3 class="text-2xl font-outfit font-bold text-white">System Health</h3>
                        <p class="text-slate-400">Real-time overview of ORAAB network performance</p>
                    </div>
                    <div class="flex space-x-3">
                        <button class="btn btn-secondary border border-slate-700">Export Report</button>
                        <button onclick="oraabDashboard.showNewUserModal()" class="btn btn-primary">Add System User</button>
                    </div>
                </div>

                <!-- Capacity Overview -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    ${this.renderHealthCard('Center Loads', stats.center_loads + '%', 'Normal', 'bg-emerald-500/5 glass-emerald')}
                    ${this.renderHealthCard('Total Appointments', stats.total_today, 'Daily Volume', 'bg-blue-500/5')}
                    ${this.renderHealthCard('System Uptime', '99.9%', 'Secure', 'bg-yellow-500/5')}
                </div>

                <!-- Tab Navigation (Mock) -->
                <div class="border-b border-slate-800 flex space-x-8">
                    <button class="py-4 border-b-2 border-emerald-500 text-emerald-500 font-bold">Centers Management</button>
                    <button class="py-4 text-slate-500 font-medium hover:text-white transition-colors">Recruitment Agencies</button>
                    <button class="py-4 text-slate-500 font-medium hover:text-white transition-colors">Orientation Logs</button>
                </div>

                <!-- Centers Management List -->
                <div class="card p-0">
                    ${ui.table({
            headers: ['Medical Center', 'Capacity', 'Current Load', 'Status', 'Actions'],
            rows: (stats.centers || []).map(c => [
                `<span class="font-bold text-white">${c.name}</span>`,
                c.daily_capacity,
                `<div class="w-full bg-navy-900 rounded-full h-2 max-w-[100px]">
                                <div class="bg-emerald-500 h-2 rounded-full" style="width: ${(c.current_load / c.daily_capacity) * 100}%"></div>
                            </div>`,
                c.is_active ? ui.badge('ACTIVE') : ui.badge('INACTIVE'),
                `<button onclick="oraabDashboard.toggleCenterStatus('${c.id}')" class="text-xs ${c.is_active ? 'text-rose-500' : 'text-emerald-500'} font-bold">
                                ${c.is_active ? 'Suspend' : 'Activate'}
                            </button>`
            ])
        })}
                </div>

                <!-- Orientation Logs (Audit Trail) -->
                <div class="space-y-4">
                    <h4 class="text-lg font-outfit font-bold text-white">Audit Log (Read Only)</h4>
                    <div class="card bg-navy-900/50 space-y-4 font-mono text-xs">
                        <div class="flex items-start space-x-4 p-2 border-b border-white/5">
                            <span class="text-emerald-500">[2026-02-09 10:45]</span>
                            <span class="text-slate-300">SYSTEM: Candidate #C234 assigned to Center "Hope Medical" (Load: 45%)</span>
                        </div>
                        <div class="flex items-start space-x-4 p-2 border-b border-white/5">
                            <span class="text-emerald-500">[2026-02-09 10:42]</span>
                            <span class="text-slate-300">ADMIN: User "staff_john" created with role "MEDICAL_STAFF"</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderHealthCard(label, val, sub, color) {
        return `
            <div class="card ${color} border-slate-700/30 hover-lift group">
                <p class="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold group-hover:text-white transition-colors">${label}</p>
                <div class="flex items-end justify-between mt-4">
                    <p class="text-5xl font-outfit font-bold text-white tracking-tighter">${val}</p>
                    <p class="text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md mb-1">${sub}</p>
                </div>
            </div>
        `;
    },

    async fetchSystemStats() {
        // Mock data for demo
        return {
            center_loads: 68,
            total_today: 432,
            centers: [
                { id: 1, name: 'Al-Madina Medical', daily_capacity: 100, current_load: 65, is_active: true },
                { id: 2, name: 'Global Health Center', daily_capacity: 80, current_load: 32, is_active: true },
                { id: 3, name: 'City Clinic', daily_capacity: 150, current_load: 145, is_active: true }
            ]
        };
    },

    showNewUserModal() {
        ui.modal({
            title: 'Create System User',
            content: `
                <form id="user-form" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs text-slate-500 mb-1">Username</label>
                            <input type="text" name="username" class="input-field" placeholder="john_staff">
                        </div>
                        <div>
                            <label class="block text-xs text-slate-500 mb-1">Role</label>
                            <select name="role" class="input-field">
                                <option value="MEDICAL_STAFF">Medical Staff</option>
                                <option value="DOCTOR">Doctor</option>
                                <option value="ORAAB_ADMIN">ORAAB Admin</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs text-slate-500 mb-1">Email Address</label>
                        <input type="email" name="email" class="input-field" placeholder="john@example.com">
                    </div>
                    <p class="text-xs text-amber-500 italic">User will be created with default credentials. Password reset required on first login.</p>
                </form>
            `,
            actions: `
                <button onclick="ui.closeModal(this.closest('.modal-backdrop').id)" class="btn btn-secondary">Cancel</button>
                <button onclick="alert('User created successfully (Mock)')" class="btn btn-primary">Create User</button>
            `
        });
    },

    async toggleCenterStatus(id) {
        alert('Center status toggled (API CALL)');
    }
};

window.oraabDashboard = oraabDashboard;
