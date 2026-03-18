// Vehicle Status Widget - Web Component
class VehicleStatusWidget extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.vehicles = [];
        this.loading = true;
        this.error = null;
        this.lastUpdated = '';
        this.refreshInterval = null;
    }

    connectedCallback() {
        this.render();
        this.fetchVehicles();
        this.refreshInterval = setInterval(() => this.fetchVehicles(), 300000);
    }

    disconnectedCallback() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
    }

    get vehicleStats() {
        const stats = {
            total: this.vehicles.length,
            active: 0,
            inactive: 0,
            maintenance: 0
        };
        
        this.vehicles.forEach(vehicle => {
            const status = (vehicle.status || '').toLowerCase();
            if (status.includes('active') || status.includes('running') || status.includes('online')) {
                stats.active++;
            } else if (status.includes('maintenance') || status.includes('service')) {
                stats.maintenance++;
            } else {
                stats.inactive++;
            }
        });
        
        return stats;
    }

    async fetchVehicles() {
        try {
            this.loading = true;
            this.error = null;
            this.render();
            
            const data = await fetchFromAPI('vehicle');
            this.vehicles = data.items || [];
            this.lastUpdated = new Date().toLocaleTimeString();
            
        } catch (err) {
            console.error('Failed to fetch vehicles:', err);
            this.error = `API Error: ${err.message}`;
            
            this.vehicles = [
                { id: '1', registration: 'ABC123', name: 'Truck 1', status: 'Active', odometerValue: 15420 },
                { id: '2', registration: 'DEF456', name: 'Truck 2', status: 'Active', odometerValue: 23150 },
                { id: '3', registration: 'GHI789', name: 'Truck 3', status: 'Maintenance', odometerValue: 18760 },
                { id: '4', registration: 'JKL012', name: 'Truck 4', status: 'Inactive', odometerValue: 8900 }
            ];
            this.lastUpdated = new Date().toLocaleTimeString();
        } finally {
            this.loading = false;
            this.render();
        }
    }

    render() {
        const stats = this.vehicleStats;
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .space-y-2 > * + * {
                    margin-top: 0.5rem;
                }
                .text-center {
                    text-align: center;
                }
                .text-gray-500 {
                    color: #6b7280;
                }
                .text-red-500 {
                    color: #ef4444;
                }
                .text-sm {
                    font-size: 0.875rem;
                    line-height: 1.25rem;
                }
                .text-xs {
                    font-size: 0.75rem;
                    line-height: 1rem;
                }
                .text-lg {
                    font-size: 1.125rem;
                    line-height: 1.75rem;
                }
                .text-gray-600 {
                    color: #4b5563;
                }
                .text-blue-600 {
                    color: #2563eb;
                }
                .text-green-600 {
                    color: #16a34a;
                }
                .text-orange-600 {
                    color: #ea580c;
                }
                .font-bold {
                    font-weight: 700;
                }
                .flex {
                    display: flex;
                }
                .justify-between {
                    justify-content: space-between;
                }
                .items-center {
                    align-items: center;
                }
                .mt-2 {
                    margin-top: 0.5rem;
                }
            </style>
            <div class="space-y-2">
                ${this.loading ? `
                    <div class="text-center text-gray-500">
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        Loading vehicles...
                    </div>
                ` : this.error ? `
                    <div class="text-center text-red-500 text-sm">
                        <i class="fa-solid fa-exclamation-triangle"></i>
                        ${this.error}
                    </div>
                ` : `
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Total Vehicles</span>
                        <span class="text-lg font-bold text-blue-600">${stats.total}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Active</span>
                        <span class="text-lg font-bold text-green-600">${stats.active}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Inactive</span>
                        <span class="text-lg font-bold text-gray-600">${stats.inactive}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Maintenance</span>
                        <span class="text-lg font-bold text-orange-600">${stats.maintenance}</span>
                    </div>
                    <div class="text-xs text-gray-500 mt-2">
                        Last updated: ${this.lastUpdated}
                    </div>
                `}
            </div>
        `;
    }
}

customElements.define('vehicle-status-widget', VehicleStatusWidget);
