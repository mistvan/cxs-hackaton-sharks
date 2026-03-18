// Direct Web Component Embedder
// Lightweight alternative to iframe approach

(function() {
    'use strict';

    // Widget component mapping
    const widgetComponents = {
        'driver-performance': 'driver-performance-widget',
        'vehicle-status': 'vehicle-status-widget',
        'fuel-efficiency': 'fuel-efficiency-widget',
        'route-optimization': 'route-optimization-widget',
        'maintenance-alerts': 'maintenance-alerts-widget'
    };

    // Default configuration
    const defaultConfig = {
        title: 'Widget',
        showTitle: true,
        width: 'auto',
        height: 'auto'
    };

    // Load widget script
    function loadWidgetScript(widgetId, callback) {
        const script = document.createElement('script');
        script.src = `http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/${widgetId}-widget.js`;
        script.onload = callback;
        script.onerror = () => {
            console.error(`Failed to load widget: ${widgetId}`);
        };
        document.head.appendChild(script);
    }

    // Initialize widget
    function initWidget(container, widgetId, config, refreshInterval) {
        const widgetComponent = widgetComponents[widgetId];
        if (!widgetComponent) {
            container.innerHTML = `<div style="padding: 20px; color: red; border: 1px solid #ddd; border-radius: 4px;">Unknown widget: ${widgetId}</div>`;
            return;
        }

        // Create widget element
        const widget = document.createElement(widgetComponent);
        
        // Set configuration
        widget.setAttribute('config', JSON.stringify(config));
        
        // Set refresh interval if provided
        if (refreshInterval && !isNaN(refreshInterval)) {
            widget.setAttribute('refresh-interval', refreshInterval);
        }

        // Apply styling
        widget.style.display = 'block';
        widget.style.width = config.width || 'auto';
        widget.style.height = config.height || 'auto';

        // Clear container and add widget
        container.innerHTML = '';
        container.appendChild(widget);
    }

    // Main embed function
    function embedWidget(widgetId, config = {}, options = {}) {
        // Merge with default config
        const finalConfig = { ...defaultConfig, ...config };
        
        // Find or create container
        let container;
        if (options.container) {
            container = options.container;
        } else {
            // Look for element with data-widget attribute
            container = document.querySelector(`[data-widget="${widgetId}"]`);
        }

        if (!container) {
            console.error(`Container not found for widget: ${widgetId}`);
            return;
        }

        // Load widget script and initialize
        loadWidgetScript(widgetId, () => {
            initWidget(container, widgetId, finalConfig, options.refreshInterval);
        });

        // Set up auto-refresh if specified
        if (options.refreshInterval && !isNaN(options.refreshInterval)) {
            setInterval(() => {
                initWidget(container, widgetId, finalConfig, options.refreshInterval);
            }, options.refreshInterval * 1000);
        }
    }

    // Auto-embed widgets on page load
    function autoEmbedWidgets() {
        const widgetElements = document.querySelectorAll('[data-widget]');
        
        widgetElements.forEach(element => {
            const widgetId = element.getAttribute('data-widget');
            const configAttr = element.getAttribute('data-config');
            const refreshAttr = element.getAttribute('data-refresh-interval');
            
            let config = {};
            if (configAttr) {
                try {
                    config = JSON.parse(configAttr);
                } catch (e) {
                    console.error('Invalid config attribute:', e);
                }
            }
            
            const options = {
                container: element,
                refreshInterval: refreshAttr ? parseInt(refreshAttr) : null
            };
            
            embedWidget(widgetId, config, options);
        });
    }

    // Global function for manual embedding
    window.embedWidget = embedWidget;

    // Auto-embed when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', autoEmbedWidgets);
    } else {
        autoEmbedWidgets();
    }

})();
