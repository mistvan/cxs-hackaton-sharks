// Maintenance Alerts Widget - Web Component
class MaintenanceAlertsWidget extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .space-y-2 > * + * {
                    margin-top: 0.5rem;
                }
                .flex {
                    display: flex;
                }
                .items-center {
                    align-items: center;
                }
                .p-2 {
                    padding: 0.5rem;
                }
                .bg-red-50 {
                    background-color: #fef2f2;
                }
                .bg-orange-50 {
                    background-color: #fff7ed;
                }
                .rounded {
                    border-radius: 0.25rem;
                }
                .text-red-500 {
                    color: #ef4444;
                }
                .text-orange-500 {
                    color: #f97316;
                }
                .mr-2 {
                    margin-right: 0.5rem;
                }
                .text-sm {
                    font-size: 0.875rem;
                    line-height: 1.25rem;
                }
            </style>
            <div class="space-y-2">
                <div class="flex items-center p-2 bg-red-50 rounded">
                    <i class="fa-solid fa-exclamation-triangle text-red-500 mr-2"></i>
                    <span class="text-sm">Oil change due - 2 vehicles</span>
                </div>
                <div class="flex items-center p-2 bg-orange-50 rounded">
                    <i class="fa-solid fa-wrench text-orange-500 mr-2"></i>
                    <span class="text-sm">Tire rotation - 1 vehicle</span>
                </div>
            </div>
        `;
    }
}

customElements.define('maintenance-alerts-widget', MaintenanceAlertsWidget);
