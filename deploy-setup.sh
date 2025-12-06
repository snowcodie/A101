#!/bin/bash

# Digital Ocean Deployment Setup Script
# Run this script to prepare your app for deployment

echo "🚀 Preparing Algorithm Visualizer for Digital Ocean deployment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 20+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if Docker is installed (optional)
if command -v docker &> /dev/null; then
    echo "✅ Docker version: $(docker --version)"
else
    echo "⚠️  Docker not installed (optional for local testing)"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Build the application
echo "🏗️  Building the application..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Test if Docker is available
    if command -v docker &> /dev/null; then
        echo ""
        read -p "Do you want to test the Docker build? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo "🐳 Building Docker image..."
            docker build -t algo-visualizer .
            
            if [ $? -eq 0 ]; then
                echo "✅ Docker build successful!"
                echo ""
                echo "To test locally, run: docker run -p 3000:3000 algo-visualizer"
                echo "Or use: docker-compose up"
            else
                echo "❌ Docker build failed"
            fi
        fi
    fi
    
    echo ""
    echo "🎉 Your app is ready for deployment!"
    echo ""
    echo "Next steps:"
    echo "1. Commit your changes: git add . && git commit -m 'Add deployment config'"
    echo "2. Push to GitHub: git push origin main"
    echo "3. Follow DIGITAL_OCEAN_DEPLOY.md for deployment instructions"
    echo ""
    echo "Quick deploy options:"
    echo "  → App Platform (Easiest): https://cloud.digitalocean.com/apps"
    echo "  → Droplet with Docker: See DIGITAL_OCEAN_DEPLOY.md"
    
else
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi
