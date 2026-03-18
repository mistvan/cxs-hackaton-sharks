# Driver Performance Widget - Export Guide

## Overview
The Driver Performance Widget is a self-contained web component that can be embedded on any website, including SharePoint pages. It displays real-time driver performance metrics with customizable configuration options.

## Files
- `driver-performance-widget.js` - The main widget component
- `embed.js` - Embed script for easy integration
- `demo.html` - Demo page showing different embedding options

## Quick Start

### 1. Basic Embed (Recommended)
Add this code to any HTML page:

```html
<div data-widget="driver-performance"></div>
<script src="http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/embed.js"></script>
```

### 2. Custom Configuration
```html
<div data-widget="driver-performance" 
     data-config='{"score": 7.8, "topDriver": "Maria Garcia", "title": "Team Performance"}'>
</div>
<script src="http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/embed.js"></script>
```

### 3. Live Data with Auto-Refresh
```html
<div data-widget="driver-performance" 
     data-data-source="/api/driver-performance"
     data-refresh-interval="30">
</div>
<script src="http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/embed.js"></script>
```

## SharePoint Integration

### Method 1: Script Editor Web Part
1. Edit your SharePoint page
2. Add "Script Editor" web part
3. Paste the embed code
4. Save and publish

### Method 2: Embed Web Part
1. Edit your SharePoint page
2. Add "Embed" web part
3. Choose "Embed code"
4. Paste the embed code
5. Save and publish

### SharePoint-Ready Code
```html
<div data-widget="driver-performance" 
     data-config='{"score": 8.5, "topDriver": "José Torne", "title": "Fleet Performance"}'>
</div>
<script src="http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/embed.js"></script>
```

## Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `score` | number | 8.5 | Performance score (0-maxScore) |
| `maxScore` | number | 10 | Maximum possible score |
| `topDriver` | string | "José Torne" | Name of top driver |
| `title` | string | "Score" | Widget title |
| `showTitle` | boolean | true | Whether to show title |
| `width` | string | "auto" | Widget width (e.g., "300px", "100%") |
| `height` | string | "auto" | Widget height (e.g., "200px") |
| `data-source` | string | null | API endpoint for live data |
| `refresh-interval` | number | null | Refresh interval in seconds |

## Live Data API Format

If using `data-source`, your API should return JSON in this format:

```json
{
  "score": 8.5,
  "topDriver": "José Torne",
  "title": "Performance Score"
}
```

## Manual JavaScript Embedding

```html
<div id="my-widget-container"></div>
<script src="http://localhost:63342/cxs-hackaton-sharks/mycf-web/widgets/embed.js"></script>
<script>
  embedDriverPerformanceWidget({
    "score": 9.2,
    "topDriver": "John Smith",
    "title": "Monthly Performance",
    "width": "400px"
  }, "my-widget-container");
</script>
```

## CORS Setup for Live Data

If using live data from an API, ensure CORS headers are set:

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

## Styling

The widget uses Shadow DOM to prevent CSS conflicts. The widget is fully self-contained with its own styles, but you can customize dimensions using the `width` and `height` configuration options.

## Browser Support

- Chrome 54+
- Firefox 63+
- Safari 10.1+
- Edge 79+

## Troubleshooting

### Widget Not Displaying
1. Check browser console for errors
2. Verify the widget URL is accessible
3. Ensure no JavaScript errors on the page

### Live Data Not Updating
1. Verify API endpoint is accessible
2. Check CORS headers
3. Ensure API returns valid JSON format

### SharePoint Issues
1. Some SharePoint versions may block external scripts
2. Check SharePoint's security settings
3. Consider using SharePoint's CDN for hosting

## Demo

Open `demo.html` in your browser to see different embedding options and configurations in action.

## Production Deployment

For production use:
1. Host the widget files on a CDN or static file server
2. Update the widget URL in `embed.js` to the production URL
3. Use HTTPS URLs for SharePoint integration
4. Consider versioning your widget files

## License

This widget is provided as-is for integration with Michelin Connected Fleet systems.
