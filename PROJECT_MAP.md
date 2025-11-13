# 🗺️ Project Map - AI Job Assistant

```
ai-job-assistant/                           🏠 Project Root
│
├── 📚 DOCUMENTATION (Read These First!)
│   ├── DOCS_INDEX.md                       📖 Start here - Documentation navigator
│   ├── PROJECT_SUMMARY.md                  ✅ Complete overview & checklist
│   ├── QUICKSTART.md                       🚀 Get running in 5 minutes
│   ├── INSTALLATION_GUIDE.md               📸 Visual Chrome installation
│   ├── README.md                           📘 Complete documentation
│   └── DEVELOPMENT.md                      🛠️ Developer deep-dive
│
├── ⚙️ CONFIGURATION
│   ├── package.json                        📦 Dependencies & scripts
│   ├── manifest.json                       🔌 Chrome extension config
│   ├── webpack.config.js                   📦 Build configuration
│   ├── .babelrc                            🔄 Babel presets
│   ├── .nvmrc                              🔢 Node version (22.14.0)
│   ├── .npmrc                              📮 npm registry
│   ├── .yarnrc                             🧶 Yarn registry
│   └── .gitignore                          🚫 Git ignore rules
│
├── 🎨 SOURCE CODE
│   └── src/
│       ├── popup/                          💜 React Popup UI
│       │   ├── index.jsx                   🚪 Entry point
│       │   ├── Popup.jsx                   ⚛️ Main React component
│       │   ├── popup.html                  📄 HTML template
│       │   └── popup.css                   🎨 Styles
│       │
│       ├── background/                     🔧 Background Processing
│       │   └── background.js               ⚙️ Service worker
│       │
│       ├── content/                        📄 Page Interaction
│       │   ├── content.jsx                 🤖 Content script
│       │   └── content.css                 💅 Content styles
│       │
│       └── icons/                          🎭 Extension Icons
│           ├── icon16.svg                  📦 16x16 icon
│           ├── icon32.svg                  📦 32x32 icon
│           ├── icon48.svg                  📦 48x48 icon
│           ├── icon128.svg                 📦 128x128 icon
│           ├── convert-icons.sh            🔄 Conversion script
│           └── README.md                   📖 Icon docs
│
├── 🏗️ BUILD OUTPUT
│   └── dist/                               ✨ Production build
│       ├── popup.html                      → Popup interface
│       ├── popup.js                        → Bundled React app
│       ├── background.js                   → Background worker
│       ├── content.js                      → Content script
│       ├── content.css                     → Content styles
│       ├── manifest.json                   → Extension manifest
│       └── icons/                          → Icon files
│
├── 📦 DEPENDENCIES
│   ├── node_modules/                       📚 Installed packages
│   └── yarn.lock                           🔒 Dependency lock file
│
└── 🔧 SCRIPTS
    └── setup.sh                            🚀 Automated setup
```

---

## 🎯 Key Locations

### Want to...

**📖 Understand the project?**
→ Read `DOCS_INDEX.md` first
→ Then `PROJECT_SUMMARY.md`

**🚀 Get it running?**
→ Follow `QUICKSTART.md`
→ Or run `./setup.sh`

**🎨 Change the UI?**
→ Edit `src/popup/Popup.jsx` (React component)
→ Edit `src/popup/popup.css` (Styles)

**🔧 Add features?**
→ Popup features: `src/popup/Popup.jsx`
→ Background tasks: `src/background/background.js`
→ Page interaction: `src/content/content.jsx`

**⚙️ Modify config?**
→ Chrome settings: `manifest.json`
→ Build settings: `webpack.config.js`
→ Dependencies: `package.json`

**🐛 Debug?**
→ Read `DEVELOPMENT.md` → Debugging section
→ Check Chrome console (right-click icon → Inspect)

**🚀 Deploy?**
→ Run `yarn build`
→ Load `dist/` folder in Chrome
→ Read `INSTALLATION_GUIDE.md`

---

## 📊 File Statistics

```
Total Files:        40+
Source Files:       13
Config Files:       8
Documentation:      7
Scripts:            2

Lines of Code:      1000+
React Components:   1
Background Script:  1
Content Scripts:    1

Dependencies:       11
Dev Dependencies:   9

Build Time:         ~10-15s
Bundle Size:        ~300KB
```

---

## 🔄 Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                    CHROME BROWSER                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐                                      │
│  │   Popup UI   │  ← User clicks extension icon       │
│  │  (React.js)  │                                      │
│  └──────┬───────┘                                      │
│         │                                              │
│         │ chrome.runtime.sendMessage()                │
│         ▼                                              │
│  ┌─────────────┐         chrome.storage.local         │
│  │ Background  │◄─────────────────────────────────────┤
│  │   Worker    │          (Data Storage)              │
│  └──────┬──────┘                                       │
│         │                                              │
│         │ chrome.tabs.sendMessage()                   │
│         ▼                                              │
│  ┌──────────────────┐                                 │
│  │  Content Script  │  ← Injected into web pages     │
│  │  (Page Scanner)  │                                 │
│  └──────────────────┘                                 │
│         │                                              │
│         │ Extract job data                            │
│         ▼                                              │
│  ┌──────────────────┐                                 │
│  │    Web Page      │                                 │
│  │  (LinkedIn, etc) │                                 │
│  └──────────────────┘                                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Build Process

```
┌─────────────┐
│   SOURCE    │
│    FILES    │
└──────┬──────┘
       │
       │ webpack + babel
       ▼
┌─────────────┐
│  BUNDLED    │
│    CODE     │
└──────┬──────┘
       │
       │ copy assets
       ▼
┌─────────────┐
│    DIST     │
│   FOLDER    │
└──────┬──────┘
       │
       │ load unpacked
       ▼
┌─────────────┐
│   CHROME    │
│  EXTENSION  │
└─────────────┘
```

---

## 🎨 Component Hierarchy

```
Popup Component (Popup.jsx)
│
├── Header
│   ├── Title: "🤖 AI Job Assistant"
│   └── Subtitle
│
├── Tab Navigation
│   ├── Home Tab
│   ├── Jobs Tab
│   └── Settings Tab
│
└── Tab Content
    │
    ├── Home Tab Content
    │   ├── Quick Actions Card
    │   │   ├── Scan Page Button
    │   │   ├── Auto-fill Button
    │   │   └── Generate Cover Letter Button
    │   │
    │   └── Stats Card
    │       ├── Jobs Saved Count
    │       └── Applications Count
    │
    ├── Jobs Tab Content
    │   ├── Jobs List
    │   └── Job Cards (dynamic)
    │
    └── Settings Tab Content
        ├── Settings Toggles
        │   ├── Auto-fill Toggle
        │   └── Notifications Toggle
        │
        └── About Section
```

---

## 🌈 Color Palette

```
Primary Colors:
├── Purple:      #667eea  ████████
├── Pink-Purple: #764ba2  ████████
└── White:       #ffffff  ████████

Secondary Colors:
├── Gray:        #666666  ████████
├── Light Gray:  #e0e0e0  ████████
└── Background:  #f9f9f9  ████████

Gradients:
└── Main: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
```

---

## 📱 Screen Sizes

```
Popup:           400px × 500px
Icon Sizes:      16px, 32px, 48px, 128px
Button Height:   48px
Card Padding:    16px
Border Radius:   8px
```

---

## 🔐 Permissions Used

```
✅ storage        → Save job data locally
✅ activeTab      → Access current tab
✅ scripting      → Inject content scripts
✅ contextMenus   → Right-click menu (optional)
✅ notifications  → Desktop alerts (optional)

Host Permissions:
✅ https://*/*    → Access all HTTPS sites
```

---

## 🎓 Learning Resources

### Chrome Extension
- [API Reference](https://developer.chrome.com/docs/extensions/reference/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Getting Started](https://developer.chrome.com/docs/extensions/mv3/getstarted/)

### React
- [React Docs](https://react.dev/)
- [Hooks Reference](https://react.dev/reference/react)
- [React DevTools](https://react.dev/learn/react-developer-tools)

### Build Tools
- [Webpack](https://webpack.js.org/guides/)
- [Babel](https://babeljs.io/docs/)
- [Yarn](https://yarnpkg.com/getting-started)

---

## ✨ Quick Commands

```bash
# Setup
./setup.sh                                     # Automated setup
yarn install --registry https://registry.npmjs.org  # Install deps

# Development
yarn dev                                       # Build + watch
yarn build                                     # Production build
yarn clean                                     # Clean dist/

# Icons
cd src/icons && ./convert-icons.sh            # Convert SVG→PNG

# Navigation
cd /Users/salilsahu/Desktop/projects/React/ai-job-assistant
```

---

## 🎉 You Are Here

```
        ╔════════════════════════════════╗
        ║   AI JOB ASSISTANT PROJECT     ║
        ║                                ║
        ║   Status: ✅ READY TO USE      ║
        ║   Build:  ✅ COMPLETE          ║
        ║   Docs:   ✅ COMPREHENSIVE     ║
        ║                                ║
        ║   Next: Load in Chrome! 🚀     ║
        ╚════════════════════════════════╝
```

---

**Ready to start? Follow QUICKSTART.md** 🚀

*Last Updated: November 13, 2025*
