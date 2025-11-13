#!/bin/bash

# Setup script for AI Job Assistant Chrome Extension

echo "🤖 AI Job Assistant - Setup Script"
echo "===================================="
echo ""

# Check Node.js version
echo "✓ Checking Node.js version..."
NODE_VERSION=$(node --version)
echo "  Current version: $NODE_VERSION"
echo ""

# Check Yarn
echo "✓ Checking Yarn..."
if command -v yarn >/dev/null 2>&1; then
    YARN_VERSION=$(yarn --version)
    echo "  Yarn version: $YARN_VERSION"
else
    echo "  ⚠️  Yarn not found. Please install Yarn first."
    exit 1
fi
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
yarn install --registry https://registry.npmjs.org
echo ""

# Check for icon conversion tools
echo "🎨 Checking icon conversion tools..."
ICON_TOOL=""
if command -v convert >/dev/null 2>&1; then
    ICON_TOOL="imagemagick"
    echo "  ✓ ImageMagick found"
elif command -v rsvg-convert >/dev/null 2>&1; then
    ICON_TOOL="rsvg"
    echo "  ✓ rsvg-convert found"
else
    echo "  ⚠️  No icon conversion tool found"
    echo "     Install ImageMagick: brew install imagemagick"
    echo "     OR install librsvg: brew install librsvg"
    echo "     OR convert icons manually using online tools"
fi
echo ""

# Convert icons if tool available
if [ -n "$ICON_TOOL" ]; then
    echo "🖼️  Converting SVG icons to PNG..."
    cd src/icons
    ./convert-icons.sh
    cd ../..
    echo ""
fi

# Build the extension
echo "🏗️  Building extension..."
yarn build
echo ""

# Check if build succeeded
if [ -d "dist" ]; then
    echo "✅ Build successful!"
    echo ""
    echo "📋 Next steps:"
    echo "  1. Open Chrome and go to: chrome://extensions/"
    echo "  2. Enable 'Developer mode' (toggle in top-right)"
    echo "  3. Click 'Load unpacked'"
    echo "  4. Select the 'dist' folder from this directory"
    echo ""
    echo "🎉 Your AI Job Assistant extension will be ready to use!"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
