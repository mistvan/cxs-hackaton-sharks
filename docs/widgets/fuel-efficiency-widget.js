// Fuel Efficiency Widget - Web Component
class FuelEfficiencyWidget extends HTMLElement {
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
                .text-center {
                    text-align: center;
                }
                .mb-3 {
                    margin-bottom: 0.75rem;
                }
                .text-3xl {
                    font-size: 1.875rem;
                    line-height: 2.25rem;
                }
                .font-bold {
                    font-weight: 700;
                }
                .text-blue-600 {
                    color: #2563eb;
                }
                .text-sm {
                    font-size: 0.875rem;
                    line-height: 1.25rem;
                }
                .text-gray-600 {
                    color: #4b5563;
                }
                .w-full {
                    width: 100%;
                }
                .bg-gray-200 {
                    background-color: #e5e7eb;
                }
                .rounded-full {
                    border-radius: 9999px;
                }
                .h-2 {
                    height: 0.5rem;
                }
                .bg-blue-600 {
                    background-color: #2563eb;
                }
                .text-xs {
                    font-size: 0.75rem;
                    line-height: 1rem;
                }
                .text-gray-500 {
                    color: #6b7280;
                }
                .mt-1 {
                    margin-top: 0.25rem;
                }
            </style>
            <div>
                <div class="text-center mb-3">
                    <div class="text-3xl font-bold text-blue-600">7.2</div>
                    <div class="text-sm text-gray-600">Avg L/100km</div>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full" style="width: 72%"></div>
                </div>
                <div class="text-xs text-gray-500 mt-1">12% improvement this month</div>
            </div>
        `;
    }
}

customElements.define('fuel-efficiency-widget', FuelEfficiencyWidget);
