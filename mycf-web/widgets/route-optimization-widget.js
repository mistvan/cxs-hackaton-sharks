// Route Optimization Widget - Web Component
class RouteOptimizationWidget extends HTMLElement {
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
                .justify-between {
                    justify-content: space-between;
                }
                .text-sm {
                    font-size: 0.875rem;
                    line-height: 1.25rem;
                }
                .text-gray-600 {
                    color: #4b5563;
                }
                .font-bold {
                    font-weight: 700;
                }
                .text-blue-600 {
                    color: #2563eb;
                }
                .text-green-600 {
                    color: #16a34a;
                }
                .text-xs {
                    font-size: 0.75rem;
                    line-height: 1rem;
                }
                .text-gray-500 {
                    color: #6b7280;
                }
            </style>
            <div class="space-y-2">
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Active Routes</span>
                    <span class="font-bold text-blue-600">12</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Optimized Today</span>
                    <span class="font-bold text-green-600">8</span>
                </div>
                <div class="text-xs text-gray-500">Saved 245 km this week</div>
            </div>
        `;
    }
}

customElements.define('route-optimization-widget', RouteOptimizationWidget);
