// Optimized Widget Builder - Generates minimal widget packages
class WidgetBuilder {
    constructor() {
        this.widgets = {
            'driver-performance': {
                name: 'Driver Performance',
                template: this.getDriverPerformanceTemplate(),
                styles: this.getDriverPerformanceStyles(),
                dependencies: []
            },
            'vehicle-status': {
                name: 'Vehicle Status',
                template: this.getVehicleStatusTemplate(),
                styles: this.getVehicleStatusStyles(),
                dependencies: []
            },
            'fuel-efficiency': {
                name: 'Fuel Efficiency',
                template: this.getFuelEfficiencyTemplate(),
                styles: this.getFuelEfficiencyStyles(),
                dependencies: []
            },
            'route-optimization': {
                name: 'Route Optimization',
                template: this.getRouteOptimizationTemplate(),
                styles: this.getRouteOptimizationStyles(),
                dependencies: []
            },
            'maintenance-alerts': {
                name: 'Maintenance Alerts',
                template: this.getMaintenanceAlertsTemplate(),
                styles: this.getMaintenanceAlertsStyles(),
                dependencies: []
            }
        };
    }

    // Minify CSS
    minifyCSS(css) {
        return css
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
            .replace(/\s+/g, ' ') // Collapse whitespace
            .replace(/;\s*}/g, '}') // Remove semicolons before closing braces
            .replace(/\s*{\s*/g, '{') // Remove spaces around braces
            .replace(/\s*}\s*/g, '}')
            .replace(/\s*;\s*/g, ';') // Remove spaces around semicolons
            .replace(/\s*:\s*/g, ':') // Remove spaces around colons
            .replace(/\s*,\s*/g, ',') // Remove spaces around commas
            .trim();
    }

    // Minify JavaScript
    minifyJS(js) {
        return js
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
            .replace(/\/\/.*$/gm, '') // Remove line comments
            .replace(/\s+/g, ' ') // Collapse whitespace
            .replace(/;\s*}/g, '}') // Remove semicolons before closing braces
            .replace(/\s*{\s*/g, '{')
            .replace(/\s*}\s*/g, '}')
            .replace(/\s*;\s*/g, ';')
            .replace(/\s*,\s*/g, ',')
            .trim();
    }

    // Generate standalone widget package
    generateStandaloneWidget(widgetId, config = {}) {
        const widget = this.widgets[widgetId];
        if (!widget) throw new Error(`Widget ${widgetId} not found`);

        const styles = this.minifyCSS(widget.styles);
        const template = widget.template;
        const script = this.generateWidgetScript(widgetId, config);

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${widget.name} Widget</title>
    <style>${styles}</style>
</head>
<body>
    ${template}
    <script>${script}</script>
</body>
</html>`;
    }

    // Generate widget script for standalone use
    generateWidgetScript(widgetId, config) {
        const defaultConfig = {
            score: 8.5,
            maxScore: 10,
            topDriver: 'Sample Driver',
            title: 'Performance Score',
            showTitle: true,
            autoRefresh: false,
            refreshInterval: 30
        };

        const finalConfig = { ...defaultConfig, ...config };

        if (widgetId === 'driver-performance') {
            return this.minifyJS(`
                const config = ${JSON.stringify(finalConfig)};
                function updateWidget(data) {
                    Object.assign(config, data);
                    render();
                }
                function render() {
                    const percentage = (config.score / config.maxScore) * 100;
                    const progressColor = percentage >= 80 ? '#22c55e' : percentage >= 60 ? '#f59e0b' : percentage >= 40 ? '#ef4444' : '#6b7280';
                    document.querySelector('.score-display').textContent = config.score + '/' + config.maxScore;
                    document.querySelector('.progress-bar').style.width = percentage + '%';
                    document.querySelector('.progress-bar').style.backgroundColor = progressColor;
                    document.querySelector('.driver-name').textContent = config.topDriver;
                    if (config.showTitle) {
                        document.querySelector('.widget-title').textContent = config.title;
                        document.querySelector('.widget-title').style.display = 'block';
                    } else {
                        document.querySelector('.widget-title').style.display = 'none';
                    }
                }
                document.addEventListener('DOMContentLoaded', render);
                ${config.autoRefresh ? `setInterval(() => {
                    fetch('/api/widget-data').then(r => r.json()).then(updateWidget).catch(console.error);
                }, ${config.refreshInterval * 1000});` : ''}
            `);
        }

        return '// Widget script placeholder';
    }

    // Driver Performance Widget Templates
    getDriverPerformanceTemplate() {
        return `
        <div class="widget-container">
            <div class="widget-title">Performance Score</div>
            <div class="widget-content">
                <div class="score-header">
                    <span>Performance Score</span>
                    <span class="score-display">8.5/10</span>
                </div>
                <div class="progress-track">
                    <div class="progress-bar" style="width: 85%; background-color: #22c55e;"></div>
                </div>
                <div class="driver-info">
                    <div class="driver-icon">J</div>
                    <span class="driver-name">Sample Driver</span>
                </div>
            </div>
        </div>`;
    }

    getDriverPerformanceStyles() {
        return `
        .widget-container {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 16px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            border: 1px solid #e5e7eb;
            max-width: 400px;
        }
        .widget-title {
            font-size: 0.875rem;
            font-weight: 600;
            color: #374151;
            margin-bottom: 12px;
        }
        .score-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            font-size: 0.875rem;
        }
        .score-display {
            font-size: 1.125rem;
            font-weight: 700;
            color: #111827;
        }
        .progress-track {
            width: 100%;
            height: 8px;
            background-color: #e5e7eb;
            border-radius: 9999px;
            margin-bottom: 12px;
            overflow: hidden;
        }
        .progress-bar {
            height: 100%;
            border-radius: 9999px;
            transition: width 0.3s ease-in-out;
        }
        .driver-info {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 0.75rem;
            color: #6b7280;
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
        `;
    }

    // Placeholder templates for other widgets
    getVehicleStatusTemplate() {
        return `<div class="widget-container"><h3>Vehicle Status</h3><p>Active: 2 | Idle: 0 | Stopped: 26</p></div>`;
    }

    getVehicleStatusStyles() {
        return `.widget-container{padding:16px;background:white;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,0.1);}`;
    }

    getFuelEfficiencyTemplate() {
        return `<div class="widget-container"><h3>Fuel Efficiency</h3><p>8.2 L/100km</p></div>`;
    }

    getFuelEfficiencyStyles() {
        return `.widget-container{padding:16px;background:white;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,0.1);}`;
    }

    getRouteOptimizationTemplate() {
        return `<div class="widget-container"><h3>Route Optimization</h3><p>3 routes optimized today</p></div>`;
    }

    getRouteOptimizationStyles() {
        return `.widget-container{padding:16px;background:white;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,0.1);}`;
    }

    getMaintenanceAlertsTemplate() {
        return `<div class="widget-container"><h3>Maintenance</h3><p>2 alerts active</p></div>`;
    }

    getMaintenanceAlertsStyles() {
        return `.widget-container{padding:16px;background:white;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,0.1);}`;
    }

    // Get widget info for UI
    getWidgetInfo(widgetId) {
        const widget = this.widgets[widgetId];
        if (!widget) return null;

        const standalone = this.generateStandaloneWidget(widgetId);
        const size = new Blob([standalone]).size;

        return {
            id: widgetId,
            name: widget.name,
            standaloneSize: size,
            embedSize: this.getEmbedCodeSize(widgetId)
        };
    }

    getEmbedCodeSize(widgetId) {
        const embedCode = `<div data-widget="${widgetId}"></div><script src="http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/embed.js"></script>`;
        return new Blob([embedCode]).size;
    }
}

// Export for use in the application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WidgetBuilder;
} else {
    window.WidgetBuilder = WidgetBuilder;
}
