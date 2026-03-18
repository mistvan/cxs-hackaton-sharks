// Driver Performance Widget - Web Component
class DriverPerformanceWidget extends HTMLElement {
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
                .space-y-3 > * + * {
                    margin-top: 0.75rem;
                }
                .flex {
                    display: flex;
                }
                .justify-between {
                    justify-content: space-between;
                }
                .text-sm {
                    font-size: 0.875rem;
                    line-height: 1.25rem;
                }
                .mb-1 {
                    margin-bottom: 0.25rem;
                }
                .font-bold {
                    font-weight: 700;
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
                .bg-green-500 {
                    background-color: #22c55e;
                }
                .text-xs {
                    font-size: 0.75rem;
                    line-height: 1rem;
                }
                .text-gray-500 {
                    color: #6b7280;
                }
            </style>
            <div>
                <div class="space-y-3">
                    <div>
                        <div class="flex justify-between text-sm mb-1">
                            <span>Score</span>
                            <span class="font-bold">8.5/10</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="bg-green-500 h-2 rounded-full" style="width: 85%"></div>
                        </div>
                    </div>
                    <div class="text-xs text-gray-500">Top driver: José Torne</div>
                </div>
            </div>
        `;
    }
}

customElements.define('driver-performance-widget', DriverPerformanceWidget);
