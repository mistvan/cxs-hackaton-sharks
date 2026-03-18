// Driver Performance Widget Embed Script
// Use this script to embed the widget on any website

(function() {
    'use strict';

    const WIDGET_CONFIG = {
        widgetUrl: 'http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/driver-performance-widget.js',
        widgetElement: 'driver-performance-widget',
        widgetClass: 'driver-performance-widget-embed'
    };

    // Main embed function
    function embedWidget(config) {
        // Create widget container
        const container = document.createElement('div');
        container.className = WIDGET_CONFIG.widgetClass;
        
        // Create the widget element
        const widget = document.createElement(WIDGET_CONFIG.widgetElement);
        
        // Apply configuration
        if (config) {
            if (typeof config === 'string') {
                widget.setAttribute('config', config);
            } else {
                widget.setAttribute('config', JSON.stringify(config));
            }
        }
        
        // Apply optional attributes
        if (config && config.dataSource) {
            widget.setAttribute('data-source', config.dataSource);
        }
        if (config && config.refreshInterval) {
            widget.setAttribute('refresh-interval', config.refreshInterval);
        }
        
        container.appendChild(widget);
        return container;
    }

    // Load the widget script
    function loadWidgetScript(callback) {
        // Check if widget is already loaded
        if (customElements && customElements.get(WIDGET_CONFIG.widgetElement)) {
            callback();
            return;
        }

        const script = document.createElement('script');
        script.src = WIDGET_CONFIG.widgetUrl;
        script.onload = callback;
        script.onerror = function() {
            console.error('Failed to load Driver Performance Widget script');
        };
        
        document.head.appendChild(script);
    }

    // Auto-initialize function
    function autoInit() {
        // Find all elements with data-widget="driver-performance"
        const placeholders = document.querySelectorAll('[data-widget="driver-performance"]');
        
        placeholders.forEach(function(placeholder) {
            const config = placeholder.getAttribute('data-config');
            const dataSource = placeholder.getAttribute('data-source');
            const refreshInterval = placeholder.getAttribute('data-refresh-interval');
            
            const widgetConfig = {};
            if (config) {
                try {
                    Object.assign(widgetConfig, JSON.parse(config));
                } catch (e) {
                    console.warn('Invalid widget configuration in data-config:', e);
                }
            }
            if (dataSource) {
                widgetConfig.dataSource = dataSource;
            }
            if (refreshInterval) {
                widgetConfig.refreshInterval = refreshInterval;
            }
            
            loadWidgetScript(function() {
                const widget = embedWidget(widgetConfig);
                placeholder.parentNode.replaceChild(widget, placeholder);
            });
        });
    }

    // Global function for manual embedding
    window.embedDriverPerformanceWidget = function(config, targetId) {
        loadWidgetScript(function() {
            const widget = embedWidget(config);
            
            if (targetId) {
                const target = document.getElementById(targetId);
                if (target) {
                    target.appendChild(widget);
                } else {
                    console.error('Target element with id "' + targetId + '" not found');
                }
            } else {
                // Append to body if no target specified
                document.body.appendChild(widget);
            }
        });
    };

    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', autoInit);
    } else {
        autoInit();
    }

})();
