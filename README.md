# 🤖 AI Job Assistant - Chrome Extension

An intelligent Chrome extension built with React.js to help streamline your job search and application process.

## 📋 Features

- **Job Posting Scanner**: Automatically extract job details from web pages
- **Smart Data Storage**: Save and organize job postings locally
- **Auto-fill Forms**: Quickly fill application forms with saved information
- **AI Analysis**: Get insights and recommendations for job postings
- **Beautiful UI**: Modern, intuitive popup interface built with React
- **Floating Action Button**: Quick access to features on any job posting page

## 🛠️ Tech Stack

- **Framework**: React 18.2
- **Build Tool**: Webpack 5
- **Language**: JavaScript (ES6+)
- **Package Manager**: Yarn
- **Node Version**: 22.14.0
- **Chrome Extension API**: Manifest V3

## 📦 Project Structure

```
ai-job-assistant/
├── manifest.json                 # Chrome extension manifest
├── package.json                  # Dependencies and scripts
├── webpack.config.js             # Webpack configuration
├── .babelrc                      # Babel configuration
├── .nvmrc                        # Node version specification
├── .gitignore                    # Git ignore rules
├── README.md                     # This file
└── src/
    ├── popup/                    # Extension popup
    │   ├── index.jsx            # Popup entry point
    │   ├── Popup.jsx            # Main popup component
    │   ├── popup.html           # Popup HTML template
    │   └── popup.css            # Popup styles
    ├── background/               # Background service worker
    │   └── background.js        # Background script
    ├── content/                  # Content scripts
    │   ├── content.jsx          # Content script logic
    │   └── content.css          # Content script styles
    └── icons/                    # Extension icons
        ├── icon16.svg           # 16x16 icon
        ├── icon32.svg           # 32x32 icon
        ├── icon48.svg           # 48x48 icon
        ├── icon128.svg          # 128x128 icon
        ├── convert-icons.sh     # Icon conversion script
        └── README.md            # Icon documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22.14.0 (use nvm: `nvm use` or `nvm install 22.14.0`)
- Yarn package manager
- Google Chrome browser

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd ai-job-assistant
   ```

2. **Install dependencies**:
   ```bash
   yarn install
   ```

3. **Convert SVG icons to PNG** (required for Chrome):
   
   Option A - Install ImageMagick (recommended):
   ```bash
   brew install imagemagick
   cd src/icons
   ./convert-icons.sh
   ```
   
   Option B - Use online converter:
   - Visit https://cloudconvert.com/svg-to-png
   - Convert each SVG file in `src/icons/` to PNG
   - Save them with the same names in the same folder

4. **Build the extension**:
   ```bash
   yarn build
   ```

### Development

For development with auto-rebuild on file changes:

```bash
yarn dev
```

This will watch your source files and rebuild automatically.

## 📥 Loading the Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`

2. Enable **Developer mode** (toggle in top-right corner)

3. Click **Load unpacked**

4. Select the `dist` folder from your project directory

5. The extension icon should appear in your Chrome toolbar! 🎉

## 🎯 Usage

### Scanning Job Postings

1. **Visit any job posting page** (LinkedIn, Indeed, Glassdoor, etc.)

2. **Click the floating robot button** (🤖) at the bottom-right of the page
   - OR -
   **Click the extension icon** in Chrome toolbar and click "Scan Current Page"

3. The extension will automatically extract:
   - Job title
   - Company name
   - Location
   - Job description
   - Salary (if available)

### Managing Saved Jobs

1. Click the extension icon in Chrome toolbar

2. Navigate to the **Jobs** tab to view all saved positions

3. See your stats and manage your job applications

### Settings

Customize the extension behavior in the **Settings** tab:
- Enable/disable auto-fill features
- Manage notifications
- View extension information

## 🔧 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Development | `yarn dev` | Build and watch for changes |
| Production | `yarn build` | Create production build |
| Clean | `yarn clean` | Remove dist folder |

## 🏗️ Build Output

The build process creates a `dist/` folder with:
- `manifest.json` - Extension manifest
- `popup.html` - Popup interface
- `popup.js` - Popup React bundle
- `background.js` - Background service worker
- `content.js` - Content script bundle
- `content.css` - Content script styles
- `icons/` - Extension icons

## 🔌 Chrome Extension APIs Used

- **chrome.storage** - Store job data and settings locally
- **chrome.tabs** - Interact with browser tabs
- **chrome.runtime** - Message passing between components
- **chrome.scripting** - Inject content scripts
- **chrome.contextMenus** - Right-click menu options
- **chrome.notifications** - Desktop notifications

## 🎨 Customization

### Changing Colors

Edit the color scheme in `src/popup/popup.css`:
```css
/* Primary color */
background: #667eea;

/* Secondary color */
background: #764ba2;
```

### Adding New Features

1. **Popup features**: Edit `src/popup/Popup.jsx`
2. **Background tasks**: Edit `src/background/background.js`
3. **Page interactions**: Edit `src/content/content.jsx`

### Modifying Permissions

Edit `manifest.json` to add or remove permissions:
```json
"permissions": [
  "storage",
  "activeTab",
  "scripting"
]
```

## 🐛 Troubleshooting

### Extension doesn't load
- Make sure you ran `yarn build` first
- Check that PNG icons exist in `src/icons/`
- Load the `dist` folder, not the root folder

### Icons not showing
- Convert SVG icons to PNG format
- Run `cd src/icons && ./convert-icons.sh`
- Or manually convert using online tools

### Content script not working
- Check browser console for errors
- Ensure the site is not blocked by CSP
- Verify manifest permissions

### Build errors
- Ensure Node.js 22.14.0 is installed: `node --version`
- Delete `node_modules` and run `yarn install` again
- Clear `dist` folder: `yarn clean` then `yarn build`

## 📝 Development Notes

### Code Structure

- **Popup**: React components for the extension popup UI
- **Background**: Service worker for background tasks and message handling
- **Content**: Injected scripts that interact with web pages

### Message Passing

Components communicate using Chrome's message passing:

```javascript
// From popup/content to background
chrome.runtime.sendMessage({ action: 'saveJobData', data: jobInfo });

// From background to content
chrome.tabs.sendMessage(tabId, { action: 'scanJobPosting' });
```

### Storage

Data is stored locally using Chrome Storage API:

```javascript
// Save
chrome.storage.local.set({ jobData: data });

// Retrieve
chrome.storage.local.get(['jobData'], (result) => {
  console.log(result.jobData);
});
```

## 🚀 Future Enhancements

- [ ] AI-powered resume matching
- [ ] Cover letter generation
- [ ] Application tracking
- [ ] Interview preparation tips
- [ ] Salary negotiation insights
- [ ] Job market analytics
- [ ] Integration with job boards APIs
- [ ] Export data to CSV/PDF

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Development Team

Built with ❤️ using React.js and Chrome Extension APIs

## 🔗 Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [React Documentation](https://react.dev/)
- [Webpack Documentation](https://webpack.js.org/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)

---

**Happy Job Hunting! 🎯**
