/**
 * ORAAB Medical Center Dashboard
 */
const medicalDashboard = {
    appointments: [],

    async render() {
        this.appointments = await this.fetchAppointments();
        const role = auth.getRole();

        return `
            <div class="space-y-8">
                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${this.renderStatCard('Today Appointments', this.appointments.length, 'bg-navy-800')}
                    ${this.renderStatCard('Checked In', this.appointments.filter(a => a.status === 'CHECKED-IN').length, 'bg-blue-500/10 text-blue-500')}
                    ${this.renderStatCard('Pending Exams', this.appointments.filter(a => a.status === 'EXAMS_IN_PROGRESS').length, 'bg-yellow-500/10 text-yellow-500')}
                    ${this.renderStatCard('Completed', this.appointments.filter(a => ['FIT', 'UNFIT'].includes(a.status)).length, 'bg-emerald-500/10 text-emerald-500')}
                </div>

                <!-- Daily Appointments -->
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h3 class="text-xl font-outfit font-bold text-white">Daily Queue</h3>
                    <div class="flex items-center space-x-2">
                        <span class="text-xs text-slate-500 uppercase tracking-widest font-semibold">Live Updates</span>
                        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    </div>
                </div>

                <div class="card p-0 overflow-hidden">
                    ${ui.table({
            headers: ['Candidate', 'Passport', 'Profession', 'Status', 'Actions'],
            rows: this.appointments.map(a => [
                `<div class="flex flex-col">
                                <span class="font-medium text-white">${a.candidate_name}</span>
                                <span class="text-xs text-slate-500">${a.candidate_nationality}</span>
                            </div>`,
                a.candidate_passport,
                a.candidate_profession,
                ui.badge(a.status),
                this.renderActions(a, role)
            ])
        })}
                </div>
            </div>
        `;
    },

    renderStatCard(label, val, colors) {
        return `
            <div class="card ${colors} hover-lift group">
                <p class="text-xs uppercase tracking-widest font-bold opacity-50 group-hover:opacity-100 transition-opacity">${label}</p>
                <p class="text-4xl font-outfit font-bold mt-2 tracking-tight">${val}</p>
            </div>
        `;
    },

    renderActions(appointment, role) {
        if (appointment.status === 'CREATED') {
            return `<button onclick="medicalDashboard.handleCheckIn('${appointment.id}')" class="btn btn-primary text-xs">Check In</button>`;
        }

        if (appointment.status === 'CHECKED-IN') {
            return `<button onclick="medicalDashboard.showExamModal('${appointment.id}')" class="btn btn-secondary text-xs">Enter Exams</button>`;
        }

        if (appointment.status === 'EXAMS_IN_PROGRESS' && role === 'MEDICAL_STAFF') {
            return `<button onclick="medicalDashboard.showAssessmentModal('${appointment.id}')" class="btn btn-primary text-xs">Final Assess</button>`;
        }

        if (['FIT', 'UNFIT'].includes(appointment.status)) {
            return `<button onclick="medicalDashboard.viewCertificate('${appointment.id}')" class="text-emerald-500 hover:underline text-xs font-semibold">View Result</button>`;
        }

        return `<span class="text-slate-500 text-xs italic">Processing...</span>`;
    },

    async fetchAppointments() {
        try {
            return await api.get('/appointments/');
        } catch (error) {
            return [];
        }
    },

    async handleCheckIn(id) {
        if (!confirm('Proceed with candidate check-in?')) return;
        try {
            await api.patch(`/appointments/${id}/`, { status: 'CHECKED-IN' });
            window.location.reload();
        } catch (error) {
            alert('Check-in failed: ' + (error.detail || 'Error'));
        }
    },

    async showExamModal(appointmentId) {
        ui.modal({
            title: 'Medical Examination Entry',
            content: `
                <form id="exam-form" onsubmit="medicalDashboard.handleExamSubmit(event, '${appointmentId}')" class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="card bg-navy-900/50 p-4">
                            <h5 class="text-sm font-bold text-emerald-500 mb-4 uppercase">Vital Signs</h5>
                            <div class="space-y-3">
                                <div>
                                    <label class="block text-xs text-slate-500 mb-1">Blood Pressure</label>
                                    <input type="text" name="blood_pressure" class="input-field" placeholder="120/80">
                                </div>
                                <div>
                                    <label class="block text-xs text-slate-500 mb-1">Heart Rate</label>
                                    <input type="number" name="heart_rate" class="input-field" placeholder="72">
                                </div>
                            </div>
                        </div>

                        <div class="card bg-navy-900/50 p-4">
                            <h5 class="text-sm font-bold text-blue-500 mb-4 uppercase">Lab Results</h5>
                            <div class="space-y-3">
                                <div>
                                    <label class="block text-xs text-slate-500 mb-1">Exam Type</label>
                                    <select name="exam_type" class="input-field">
                                        <option value="GENERAL">General Physical</option>
                                        <option value="BLOOD">Blood Analysis</option>
                                        <option value="XRAY">Chest X-Ray</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs text-slate-500 mb-1">Result Status</label>
                                    <select name="result" class="input-field">
                                        <option value="NORMAL">Normal</option>
                                        <option value="ABNORMAL">Abnormal</option>
                                        <option value="PENDING">Pending</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs text-slate-500 mb-1">Clinical Notes</label>
                        <textarea name="notes" class="input-field h-24" placeholder="Enter findings..."></textarea>
                    </div>
                </form>
            `,
            actions: `
                <button onclick="ui.closeModal(this.closest('.modal-backdrop').id)" class="btn btn-secondary">Cancel</button>
                <button onclick="document.getElementById('exam-form').requestSubmit()" class="btn btn-primary">Save Results</button>
            `
        });
    },

    async handleExamSubmit(event, appointmentId) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const data = {
            appointment: appointmentId,
            ...Object.fromEntries(formData.entries())
        };

        try {
            await api.post('/exams/', data);
            ui.closeModal(document.querySelector('.modal-backdrop').id);
            window.location.reload();
        } catch (error) {
            alert('Saving exam failed');
        }
    },

    async showAssessmentModal(id) {
        ui.modal({
            title: 'Final Medical Assessment',
            content: `
                <form id="assessment-form" onsubmit="medicalDashboard.handleAssessmentSubmit(event, '${id}')" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium mb-2">Final Decision</label>
                        <div class="grid grid-cols-2 gap-4">
                            <label class="flex items-center p-4 border border-slate-700 rounded-xl cursor-pointer hover:bg-emerald-500/5 transition-all">
                                <input type="radio" name="final_status" value="FIT" required class="w-4 h-4 text-emerald-500">
                                <span class="ml-3 font-bold text-emerald-500">FIT</span>
                            </label>
                            <label class="flex items-center p-4 border border-slate-700 rounded-xl cursor-pointer hover:bg-rose-500/5 transition-all">
                                <input type="radio" name="final_status" value="UNFIT" required class="w-4 h-4 text-rose-500">
                                <span class="ml-3 font-bold text-rose-500">UNFIT</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Reason (if UNFIT)</label>
                        <textarea name="remarks" class="input-field h-24" placeholder="Enter justification..."></textarea>
                    </div>
                </form>
            `,
            actions: `
                <button onclick="ui.closeModal(this.closest('.modal-backdrop').id)" class="btn btn-secondary">Cancel</button>
                <button onclick="document.getElementById('assessment-form').requestSubmit()" class="btn btn-primary">Complete Assessment</button>
            `
        });
    },

    async handleAssessmentSubmit(event, id) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());

        try {
            await api.patch(`/assessments/${id}/`, data);
            ui.closeModal(document.querySelector('.modal-backdrop').id);
            window.location.reload();
        } catch (error) {
            alert('Assessment failed');
        }
    },

    viewCertificate(id) {
        // Mock certificate view
        window.location.hash = `#verify/mock-hash-${id}`;
    }
};

window.medicalDashboard = medicalDashboard;
