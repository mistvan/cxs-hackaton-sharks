#!/bin/bash

# GitHub Pages Deployment Script for Private Repository
# Usage: ./deploy.sh

set -e

echo "🚀 Starting deployment to GitHub Pages..."

# Configuration - CHANGE THIS to your GitHub username
REPO="mistvan/cxs-hackaton-sharks"
BRANCH="main"
BUILD_DIR="deploy"

# Check if git credentials are set
if ! git config user.name >/dev/null 2>&1 || ! git config user.email >/dev/null 2>&1; then
    echo "⚠️  Git credentials not configured. Please set them:"
    echo "   git config --global user.name 'Your Name'"
    echo "   git config --global user.email 'your.email@example.com'"
    echo "   Or use: git config user.name 'Your Name' (local only)"
    exit 1
fi

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf $BUILD_DIR
mkdir -p $BUILD_DIR

# Copy required files
echo "📁 Copying files..."
mkdir -p $BUILD_DIR/widgets
mkdir -p $BUILD_DIR/api

# Copy widget files
cp mycf-web/widgets/widget.html $BUILD_DIR/widgets/
cp mycf-web/widgets/*.js $BUILD_DIR/widgets/

# Copy API config
cp mycf-web/api-config.js $BUILD_DIR/

# Create index.html for testing
cat > $BUILD_DIR/index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>Widget Test</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
        .widget { margin: 20px 0; border: 1px solid #ddd; padding: 20px; background: white; border-radius: 8px; }
        .widget h2 { margin-bottom: 15px; color: #333; }
        .code-block { background: #f8f9fa; padding: 10px; border-radius: 4px; font-family: monospace; font-size: 12px; margin-top: 10px; }
    </style>
</head>
<body>
    <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold mb-8">Widget Test Page</h1>
        
        <div class="widget">
            <h2>Driver Performance Widget</h2>
            <iframe src="widgets/widget.html?widget=driver-performance&config=%7B%22title%22%3A%22Performance%20Score%22%2C%22showTitle%22%3Atrue%7D" 
                    width="400px" height="200px" 
                    style="border: none; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);" 
                    scrolling="no" frameborder="0"></iframe>
            <div class="code-block">
                &lt;iframe src="widgets/widget.html?widget=driver-performance&config=..." width="400px" height="200px"&gt;&lt;/iframe&gt;
            </div>
        </div>
        
        <div class="widget">
            <h2>Vehicle Status Widget</h2>
            <iframe src="widgets/widget.html?widget=vehicle-status&config=%7B%22title%22%3A%22Vehicle%20Status%22%2C%22showTitle%22%3Atrue%7D" 
                    width="400px" height="200px" 
                    style="border: none; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);" 
                    scrolling="no" frameborder="0"></iframe>
            <div class="code-block">
                &lt;iframe src="widgets/widget.html?widget=vehicle-status&config=..." width="400px" height="200px"&gt;&lt;/iframe&gt;
            </div>
        </div>
        
        <div class="widget">
            <h2>Fuel Efficiency Widget</h2>
            <iframe src="widgets/widget.html?widget=fuel-efficiency&config=%7B%22title%22%3A%22Fuel%20Efficiency%22%2C%22showTitle%22%3Atrue%7D" 
                    width="400px" height="200px" 
                    style="border: none; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);" 
                    scrolling="no" frameborder="0"></iframe>
            <div class="code-block">
                &lt;iframe src="widgets/widget.html?widget=fuel-efficiency&config=..." width="400px" height="200px"&gt;&lt;/iframe&gt;
            </div>
        </div>
        
        <div class="widget">
            <h2>Route Optimization Widget</h2>
            <iframe src="widgets/widget.html?widget=route-optimization&config=%7B%22title%22%3A%22Route%20Optimization%22%2C%22showTitle%22%3Atrue%7D" 
                    width="400px" height="200px" 
                    style="border: none; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);" 
                    scrolling="no" frameborder="0"></iframe>
            <div class="code-block">
                &lt;iframe src="widgets/widget.html?widget=route-optimization&config=..." width="400px" height="200px"&gt;&lt;/iframe&gt;
            </div>
        </div>
        
        <div class="widget">
            <h2>Maintenance Alerts Widget</h2>
            <iframe src="widgets/widget.html?widget=maintenance-alerts&config=%7B%22title%22%3A%22Maintenance%20Alerts%22%2C%22showTitle%22%3Atrue%7D" 
                    width="400px" height="200px" 
                    style="border: none; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);" 
                    scrolling="no" frameborder="0"></iframe>
            <div class="code-block">
                &lt;iframe src="widgets/widget.html?widget=maintenance-alerts&config=..." width="400px" height="200px"&gt;&lt;/iframe&gt;
            </div>
        </div>
    </div>
</body>
</html>
EOF

# Initialize Git repo if not exists
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    git remote add origin https://github.com/$REPO.git
else
    # Check if GitHub remote exists, if not add it
    if ! git remote get-url github >/dev/null 2>&1; then
        echo "🔗 Adding GitHub remote..."
        git remote add github https://github.com/$REPO.git
    fi
fi

# Switch to main branch
git checkout $BRANCH 2>/dev/null || git checkout -b $BRANCH

# Copy build to root (for GitHub Pages)
echo "📋 Preparing for GitHub Pages..."
rm -rf widgets api index.html 2>/dev/null || true
cp -r $BUILD_DIR/* .

# Add and commit changes
echo "💾 Committing changes..."
git add .
git commit -m "Deploy widgets - $(date)"

# Push to GitHub (will prompt for credentials if needed)
echo "📤 Pushing to GitHub..."
echo "🔐 If prompted, enter your GitHub credentials (or use Personal Access Token)"
git push github $BRANCH --force

echo "✅ Deployment complete!"
echo "🌐 Your widgets are available at:"
echo "https://yourusername.github.io/cxs-hackaton-sharks-widgets/"
echo ""
echo "📝 Test page:"
echo "https://yourusername.github.io/cxs-hackaton-sharks-widgets/index.html"
echo ""
echo "⚙️  Don't forget to enable GitHub Pages in repository settings:"
echo "Settings → Pages → Source: Deploy from a branch → main → / (root)"
echo ""
echo "🔐 For private repos, GitHub Pages still works and is public by default!"
echo "   Your code remains private, but the built site is public."
