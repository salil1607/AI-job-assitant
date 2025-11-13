#!/bin/bash

# Icon Conversion Script for AI Job Assistant Chrome Extension

echo "Converting SVG icons to PNG..."

# Check for ImageMagick
if command -v convert >/dev/null 2>&1; then
    echo "Using ImageMagick..."
    convert icon128.svg icon128.png
    convert icon48.svg icon48.png
    convert icon32.svg icon32.png
    convert icon16.svg icon16.png
    echo "✓ Icons generated successfully with ImageMagick"
    exit 0
fi

# Check for rsvg-convert
if command -v rsvg-convert >/dev/null 2>&1; then
    echo "Using rsvg-convert..."
    rsvg-convert -w 128 -h 128 icon128.svg -o icon128.png
    rsvg-convert -w 48 -h 48 icon48.svg -o icon48.png
    rsvg-convert -w 32 -h 32 icon32.svg -o icon32.png
    rsvg-convert -w 16 -h 16 icon16.svg -o icon16.png
    echo "✓ Icons generated successfully with rsvg-convert"
    exit 0
fi

# No tools found
echo "⚠️  No conversion tools found."
echo ""
echo "Please install one of the following:"
echo "  - ImageMagick: brew install imagemagick"
echo "  - librsvg: brew install librsvg"
echo ""
echo "Or convert the SVG files to PNG manually using an online tool."
exit 1
