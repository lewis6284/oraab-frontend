/**
 * ORAAB UI Components
 * Factory for creating reusable UI elements
 */
const ui = {
    badge(status) {
        let colors = 'bg-slate-700 text-slate-300';
        switch (status?.toUpperCase()) {
            case 'FIT':
            case 'COMPLETED':
            case 'NORMAL':
                colors = 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
                break;
            case 'UNFIT':
            case 'ABNORMAL':
                colors = 'bg-rose-500/10 text-rose-500 border border-rose-500/20';
                break;
            case 'IN PROGRESS':
            case 'PENDING':
                colors = 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20';
                break;
            case 'CHECKED-IN':
                colors = 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
                break;
            case 'CREATED':
                colors = 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
                break;
        }
        return `<span class="badge ${colors}">${status}</span>`;
    },

    skeleton(type = 'row', count = 3) {
        let html = '';
        for (let i = 0; i < count; i++) {
            if (type === 'row') {
                html += `
                    <div class="h-16 mb-2 animate-skeleton rounded-lg"></div>
                `;
            } else if (type === 'card') {
                html += `
                    <div class="card h-48 animate-skeleton"></div>
                `;
            }
        }
        return html;
    },

    modal({ title, content, actions = '' }) {
        const modalId = `modal-${Math.random().toString(36).substr(2, 9)}`;
        const html = `
            <div id="${modalId}" class="modal-backdrop animate-fade-in">
                <div class="card w-full max-w-2xl transform transition-all">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-xl font-outfit font-bold text-white">${title}</h3>
                        <button onclick="ui.closeModal('${modalId}')" class="text-slate-400 hover:text-white transition-colors">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                    <div class="modal-content overflow-y-auto max-h-[70vh]">
                        ${content}
                    </div>
                    ${actions ? `<div class="mt-8 flex justify-end space-x-3">${actions}</div>` : ''}
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', html);
        return modalId;
    },

    closeModal(id) {
        const modal = document.getElementById(id);
        if (modal) {
            modal.classList.add('opacity-0');
            setTimeout(() => modal.remove(), 300);
        }
    },

    table({ headers, rows, emptyMessage = 'No data found' }) {
        if (!rows || rows.length === 0) {
            return `
                <div class="table-container p-12 text-center">
                    <div class="text-slate-500 mb-2">
                        <svg class="w-12 h-12 mx-auto opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                    </div>
                    <p class="text-slate-400">${emptyMessage}</p>
                </div>
            `;
        }

        return `
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            ${headers.map(h => `<th>${h}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.map(row => `
                            <tr class="transition-colors group">
                                ${row.map(cell => `<td class="group-hover:text-white transition-colors">${cell}</td>`).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    },

    showToast(message, type = 'success') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type === 'success' ? 'border-emerald-500/20' : 'border-rose-500/20'}`;

        const icon = type === 'success'
            ? '<svg class="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
            : '<svg class="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>';

        toast.innerHTML = `
            <div class="p-2 rounded-xl scale-110 ${type === 'success' ? 'bg-emerald-500/10' : 'bg-rose-500/10'}">${icon}</div>
            <div class="flex-1">
                <p class="text-white font-medium text-sm leading-tight">${message}</p>
                <p class="text-slate-500 text-[10px] mt-0.5">Notification • ORAAB</p>
            </div>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-exit');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }
};

window.ui = ui;
