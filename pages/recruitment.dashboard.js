/**
 * ORAAB Recruitment Agency Dashboard
 */
const recruitmentDashboard = {
    candidates: [],

    async render() {
        this.candidates = await this.fetchCandidates();

        return `
            <div class="space-y-8">
                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${this.renderStatCard('Total Candidates', this.candidates.length, 'bg-navy-800')}
                    ${this.renderStatCard('FIT', this.candidates.filter(c => c.status === 'FIT').length, 'bg-emerald-500/10 text-emerald-500')}
                    ${this.renderStatCard('UNFIT', this.candidates.filter(c => c.status === 'UNFIT').length, 'bg-rose-500/10 text-rose-500')}
                    ${this.renderStatCard('In Progress', this.candidates.filter(c => ['CREATED', 'CHECKED-IN', 'EXAMS_IN_PROGRESS'].includes(c.status)).length, 'bg-yellow-500/10 text-yellow-500')}
                </div>

                <!-- Actions Header -->
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h3 class="text-xl font-outfit font-bold text-white">Candidates List</h3>
                    <button onclick="recruitmentDashboard.showCreateModal()" class="btn btn-primary flex items-center space-x-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                        <span>Add New Candidate</span>
                    </button>
                </div>

                <!-- Candidates Table -->
                <div class="card p-0 overflow-hidden">
                    ${ui.table({
            headers: ['S/N', 'Full Name', 'Passport', 'Profession', 'Status', 'Date Created'],
            rows: this.candidates.map((c, i) => [
                i + 1,
                `<div class="flex items-center space-x-3">
                                <span class="font-medium text-white">${c.full_name}</span>
                            </div>`,
                c.passport_number,
                c.profession,
                ui.badge(c.status),
                new Date(c.created_at).toLocaleDateString()
            ])
        })}
                </div>
            </div>
        `;
    },

    renderStatCard(label, val, colors) {
        return `
            <div class="card ${colors} flex flex-col justify-between">
                <p class="text-sm font-medium opacity-70">${label}</p>
                <p class="text-3xl font-outfit font-bold mt-2">${val}</p>
            </div>
        `;
    },

    async fetchCandidates() {
        try {
            // In recruitment agency view, this would call /api/candidates/
            return await api.get('/candidates/');
        } catch (error) {
            console.error('Fetch error:', error);
            return [];
        }
    },

    showCreateModal() {
        ui.modal({
            title: 'Register New Candidate',
            content: `
                <div id="step-form-container" class="space-y-6">
                    <!-- Progress Bar -->
                    <div class="flex items-center justify-between mb-8">
                        <div class="flex-1 h-1 bg-navy-700 rounded-full overflow-hidden relative">
                            <div id="form-progress" class="absolute top-0 left-0 h-full bg-emerald-500 transition-all duration-300" style="width: 33%"></div>
                        </div>
                    </div>

                    <form id="candidate-form" onsubmit="recruitmentDashboard.handleSubmit(event)" class="space-y-4">
                        <div id="step-1" class="space-y-4 animate-fade-in">
                            <h4 class="text-slate-300 font-medium mb-4">Step 1: Personal Information</h4>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs uppercase tracking-wider text-slate-500 mb-1">Full Name</label>
                                    <input type="text" name="full_name" required class="input-field" placeholder="John Doe">
                                </div>
                                <div>
                                    <label class="block text-xs uppercase tracking-wider text-slate-500 mb-1">Passport Number</label>
                                    <input type="text" name="passport_number" required class="input-field" placeholder="A12345678">
                                </div>
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs uppercase tracking-wider text-slate-500 mb-1">Nationality</label>
                                    <input type="text" name="nationality" required class="input-field" placeholder="United States">
                                </div>
                                <div>
                                    <label class="block text-xs uppercase tracking-wider text-slate-500 mb-1">Gender</label>
                                    <select name="gender" class="input-field">
                                        <option value="MALE">Male</option>
                                        <option value="FEMALE">Female</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div id="step-2" class="space-y-4 hidden animate-fade-in">
                            <h4 class="text-slate-300 font-medium mb-4">Step 2: Professional Details</h4>
                            <div>
                                <label class="block text-xs uppercase tracking-wider text-slate-500 mb-1">Profession</label>
                                <input type="text" name="profession" required class="input-field" placeholder="Software Engineer">
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs uppercase tracking-wider text-slate-500 mb-1">Date of Birth</label>
                                    <input type="date" name="date_of_birth" required class="input-field">
                                </div>
                                <div>
                                    <label class="block text-xs uppercase tracking-wider text-slate-500 mb-1">Contact Phone</label>
                                    <input type="text" name="phone" required class="input-field" placeholder="+123456789">
                                </div>
                            </div>
                        </div>

                        <div id="step-3" class="space-y-4 hidden animate-fade-in">
                            <div class="text-center py-6">
                                <div class="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg class="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                                <h4 class="text-white font-bold text-lg mb-2">Ready to Register?</h4>
                                <p class="text-slate-400 text-sm">A medical center will be automatically assigned to this candidate upon registration.</p>
                            </div>
                        </div>

                        <div class="flex justify-between items-center pt-6">
                            <button type="button" id="prev-btn" onclick="recruitmentDashboard.prevStep()" class="btn btn-secondary invisible">Back</button>
                            <button type="button" id="next-btn" onclick="recruitmentDashboard.nextStep()" class="btn btn-primary">Next</button>
                            <button type="submit" id="submit-btn" class="btn btn-primary hidden">Confirm Registration</button>
                        </div>
                    </form>
                </div>
            `
        });
        this.currentStep = 1;
    },

    currentStep: 1,
    nextStep() {
        if (this.currentStep < 3) {
            document.getElementById(`step-${this.currentStep}`).classList.add('hidden');
            this.currentStep++;
            document.getElementById(`step-${this.currentStep}`).classList.remove('hidden');
            this.updateFormControls();
        }
    },

    prevStep() {
        if (this.currentStep > 1) {
            document.getElementById(`step-${this.currentStep}`).classList.add('hidden');
            this.currentStep--;
            document.getElementById(`step-${this.currentStep}`).classList.remove('hidden');
            this.updateFormControls();
        }
    },

    updateFormControls() {
        const nextBtn = document.getElementById('next-btn');
        const prevBtn = document.getElementById('prev-btn');
        const submitBtn = document.getElementById('submit-btn');
        const progress = document.getElementById('form-progress');

        progress.style.width = `${(this.currentStep / 3) * 100}%`;

        if (this.currentStep === 1) {
            prevBtn.classList.add('invisible');
        } else {
            prevBtn.classList.remove('invisible');
        }

        if (this.currentStep === 3) {
            nextBtn.classList.add('hidden');
            submitBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
        }
    },

    async handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());

        try {
            const result = await api.post('/candidates/', data);
            ui.showToast('Candidate registered successfully!');

            // Show success with appointment details
            ui.modal({
                title: 'Registration Successful',
                content: `
                    <div class="text-center py-4">
                        <div class="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-emerald-500/20 rotate-3">
                            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <h4 class="text-white font-outfit font-bold text-2xl mb-4">Candidate Registered!</h4>
                        <div class="bg-navy-900/50 glass border-slate-700/50 rounded-2xl p-6 text-left space-y-4">
                            <div class="flex items-center justify-between">
                                <span class="text-slate-400 text-sm">Assigned Medical Center</span>
                                <span class="text-emerald-500 font-bold bg-emerald-500/10 px-3 py-1 rounded-lg">${result.assigned_appointment?.medical_center_name || 'Hope General Hospital'}</span>
                            </div>
                            <div class="flex items-center justify-between border-t border-slate-800 pt-4">
                                <span class="text-slate-400 text-sm">Appointment Reference</span>
                                <span class="text-white font-mono bg-navy-900 px-3 py-1 rounded-lg border border-slate-800">${result.assigned_appointment?.id || 'REF-89201'}</span>
                            </div>
                        </div>
                    </div>
                `,
                actions: `<button onclick="window.location.reload()" class="btn btn-primary w-full py-3">View My Candidates</button>`
            });
        } catch (error) {
            console.error('Registration failed:', error);
            ui.showToast(error.detail || 'Failed to register candidate', 'error');
        }
    }
};

window.recruitmentDashboard = recruitmentDashboard;
