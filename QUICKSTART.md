# 🚀 Quick Start Guide - AI Job Assistant

## Prerequisites
- Node.js (v18.0.0 or higher)
- Yarn package manager
- Google Chrome browser

## One-Command Setup

Run the automated setup script:

```bash
./setup.sh
```

This will:
- Install all dependencies
- Convert icons (if tools available)
- Build the extension
- Show next steps

## Manual Setup

If you prefer manual setup:

### 1. Install Dependencies

```bash
yarn install --registry https://registry.npmjs.org
```

### 2. Build the Extension

```bash
yarn build
```

### 3. Load in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **Load unpacked**
4. Select the `dist` folder from this project
5. Done! 🎉

## Development Mode

For development with hot-reload:

```bash
yarn dev
```

Then reload the extension in Chrome after changes.

## Using the Extension

### On Job Posting Pages

1. Visit any job posting (LinkedIn, Indeed, etc.)
2. Click the 🤖 floating button (bottom-right)
3. Job details will be automatically extracted and saved

### From the Extension Popup

1. Click the extension icon in Chrome toolbar
2. Navigate between Home, Jobs, and Settings tabs
3. Use "Scan Current Page" button on job posting pages

## Features

✅ Auto-scan job postings  
✅ Save job information locally  
✅ Track application stats  
✅ Beautiful React UI  
✅ Quick access floating button  

## Troubleshooting

**Extension not loading?**
- Make sure `dist` folder exists
- Run `yarn build` first
- Check Chrome console for errors

**Icons not showing?**
- SVG icons should work in modern Chrome
- If needed, convert to PNG: `cd src/icons && ./convert-icons.sh`

**Build errors?**
- Clear and reinstall: `rm -rf node_modules && yarn install --registry https://registry.npmjs.org`

## Next Steps

- Customize the UI colors in `src/popup/popup.css`
- Add AI features in `src/background/background.js`
- Extend content scanning in `src/content/content.jsx`

Happy job hunting! 🎯
