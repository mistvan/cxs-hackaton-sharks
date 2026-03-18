// Driver Performance Widget - Web Component
class DriverPerformanceWidget extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.config = {
            score: 8.5,
            maxScore: 10,
            topDriver: 'José Torne',
            title: 'Score',
            showTitle: true,
            theme: 'default',
            width: 'auto',
            height: 'auto'
        };
    }

    connectedCallback() {
        this.loadConfig();
        this.render();
        this.startDataRefresh();
    }

    disconnectedCallback() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
    }

    loadConfig() {
        try {
            const configAttr = this.getAttribute('config');
            if (configAttr) {
                const config = JSON.parse(configAttr);
                this.config = { ...this.config, ...config };
            }
        } catch (e) {
            console.warn('Invalid widget configuration:', e);
        }
    }

    startDataRefresh() {
        const refreshInterval = this.getAttribute('refresh-interval');
        if (refreshInterval && !isNaN(refreshInterval)) {
            this.refreshInterval = setInterval(() => {
                this.fetchData();
            }, parseInt(refreshInterval) * 1000);
        }
    }

    async fetchData() {
        const dataSource = this.getAttribute('data-source');
        if (dataSource) {
            try {
                const response = await fetch(dataSource);
                const data = await response.json();
                this.updateData(data);
            } catch (e) {
                console.warn('Failed to fetch widget data:', e);
            }
        }
    }

    updateData(data) {
        if (data.score !== undefined) this.config.score = data.score;
        if (data.topDriver !== undefined) this.config.topDriver = data.topDriver;
        if (data.title !== undefined) this.config.title = data.title;
        this.render();
    }

    getProgressColor(score) {
        const percentage = (score / this.config.maxScore) * 100;
        if (percentage >= 80) return '#22c55e'; // green
        if (percentage >= 60) return '#f59e0b'; // amber
        if (percentage >= 40) return '#ef4444'; // red
        return '#6b7280'; // gray
    }

    render() {
        const percentage = (this.config.score / this.config.maxScore) * 100;
        const progressColor = this.getProgressColor(this.config.score);
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    ${this.config.width !== 'auto' ? `width: ${this.config.width};` : ''}
                    ${this.config.height !== 'auto' ? `height: ${this.config.height};` : ''}
                }
                .widget-container {
                    padding: 16px;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                    border: 1px solid #e5e7eb;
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
                .text-xs {
                    font-size: 0.75rem;
                    line-height: 1rem;
                }
                .text-gray-500 {
                    color: #6b7280;
                }
                .progress-bar {
                    transition: width 0.3s ease-in-out;
                }
                .widget-title {
                    font-size: 0.875rem;
                    font-weight: 600;
                    color: #374151;
                    margin-bottom: 12px;
                }
                .score-display {
                    font-size: 1.125rem;
                    font-weight: 700;
                    color: #111827;
                }
                .driver-info {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                .driver-icon {
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                    background: #3b82f6;
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 10px;
                    font-weight: bold;
                }
            </style>
            <div class="widget-container">
                ${this.config.showTitle ? `<div class="widget-title">${this.config.title}</div>` : ''}
                <div class="space-y-3">
                    <div>
                        <div class="flex justify-between text-sm mb-1">
                            <span>Performance Score</span>
                            <span class="score-display">${this.config.score}/${this.config.maxScore}</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="progress-bar rounded-full h-2" style="width: ${percentage}%; background-color: ${progressColor}"></div>
                        </div>
                    </div>
                    <div class="text-xs text-gray-500 driver-info">
                        <div class="driver-icon">J</div>
                        <span>Top driver: ${this.config.topDriver}</span>
                    </div>
                </div>
            </div>
        `;
    }
}

// Auto-register the custom element
if (!customElements.get('driver-performance-widget')) {
    customElements.define('driver-performance-widget', DriverPerformanceWidget);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DriverPerformanceWidget;
}
