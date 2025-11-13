# Icon Generation Script

This folder contains SVG icons for the Chrome extension.

## Converting SVG to PNG

To convert these SVG icons to PNG format (required by Chrome), you can use one of these methods:

### Method 1: Using ImageMagick (Recommended)
```bash
brew install imagemagick
convert icon128.svg icon128.png
convert icon48.svg icon48.png
convert icon32.svg icon32.png
convert icon16.svg icon16.png
```

### Method 2: Using rsvg-convert
```bash
brew install librsvg
rsvg-convert -w 128 -h 128 icon128.svg -o icon128.png
rsvg-convert -w 48 -h 48 icon48.svg -o icon48.png
rsvg-convert -w 32 -h 32 icon32.svg -o icon32.png
rsvg-convert -w 16 -h 16 icon16.svg -o icon16.png
```

### Method 3: Online Tools
Use online SVG to PNG converters like:
- https://cloudconvert.com/svg-to-png
- https://www.adobe.com/express/feature/image/convert/svg-to-png

## Creating Custom Icons

You can replace these placeholder icons with custom designs using tools like:
- Figma
- Adobe Illustrator
- Inkscape (free)
- Canva

Make sure to maintain the sizes: 16x16, 32x32, 48x48, and 128x128 pixels.
