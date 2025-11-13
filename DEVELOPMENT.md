# 🛠️ Development Guide - AI Job Assistant

## Project Architecture

### Overview
This Chrome extension follows a standard Manifest V3 architecture with three main components:

1. **Popup** - React UI for user interaction
2. **Background** - Service worker for background tasks
3. **Content Scripts** - Injected scripts for page interaction

### Technology Stack

```
├── React 18.2          → UI framework
├── Webpack 5           → Module bundler
├── Babel              → JavaScript compiler
├── Chrome API         → Extension functionality
└── CSS3               → Styling
```

## Directory Structure

```
ai-job-assistant/
├── src/
│   ├── popup/          → Extension popup UI
│   │   ├── index.jsx   → React entry point
│   │   ├── Popup.jsx   → Main component
│   │   ├── popup.html  → HTML template
│   │   └── popup.css   → Styles
│   ├── background/
│   │   └── background.js  → Service worker
│   ├── content/
│   │   ├── content.jsx    → Content script
│   │   └── content.css    → Content styles
│   └── icons/             → Extension icons
├── dist/                  → Build output
├── manifest.json          → Extension manifest
├── webpack.config.js      → Build configuration
└── package.json           → Dependencies
```

## Development Workflow

### 1. Make Changes

Edit files in the `src/` directory:
- `src/popup/` for UI changes
- `src/background/` for background logic
- `src/content/` for page interaction

### 2. Build

```bash
# Development build with watch
yarn dev

# Production build
yarn build
```

### 3. Reload Extension

After building:
1. Go to `chrome://extensions/`
2. Click the reload icon on your extension
3. Test your changes

### 4. Debug

**Popup debugging:**
- Right-click extension icon → Inspect popup

**Background debugging:**
- Go to `chrome://extensions/`
- Click "Service Worker" under your extension

**Content script debugging:**
- Open DevTools on any webpage
- Check Console tab for content script logs

## Key Files Explained

### manifest.json
Defines extension metadata, permissions, and entry points.

```json
{
  "manifest_version": 3,
  "permissions": ["storage", "activeTab", "scripting"],
  "action": { "default_popup": "popup.html" },
  "background": { "service_worker": "background.js" },
  "content_scripts": [...]
}
```

### webpack.config.js
Bundles React code and manages assets.

**Entry Points:**
- `popup` → popup/index.jsx
- `background` → background/background.js
- `content` → content/content.jsx

**Key Plugins:**
- `HtmlWebpackPlugin` → Generates popup.html
- `CopyWebpackPlugin` → Copies static assets

### src/popup/Popup.jsx
Main React component with state management.

**Features:**
- Tab navigation (Home, Jobs, Settings)
- Chrome storage integration
- Message passing to background/content

### src/background/background.js
Service worker handling background tasks.

**Responsibilities:**
- Data persistence
- Message routing
- Context menu actions
- Notifications

### src/content/content.jsx
Injected into web pages for interaction.

**Features:**
- Job posting scanner
- Form auto-fill
- Floating action button
- Page notifications

## Chrome Extension APIs

### Storage API
```javascript
// Save data
chrome.storage.local.set({ key: value });

// Retrieve data
chrome.storage.local.get(['key'], (result) => {
  console.log(result.key);
});
```

### Messaging API
```javascript
// Send message
chrome.runtime.sendMessage({ action: 'doSomething' });

// Receive message
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'doSomething') {
    // Handle it
    sendResponse({ success: true });
  }
});
```

### Tabs API
```javascript
// Get active tab
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const activeTab = tabs[0];
});

// Send message to tab
chrome.tabs.sendMessage(tabId, { action: 'scan' });
```

## Common Tasks

### Adding a New Feature

1. **Decide component:**
   - User-facing? → Add to `popup/Popup.jsx`
   - Page interaction? → Add to `content/content.jsx`
   - Background task? → Add to `background/background.js`

2. **Implement the feature**

3. **Add message passing if needed:**
   ```javascript
   // In popup or content
   chrome.runtime.sendMessage({ action: 'newFeature' });
   
   // In background
   chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
     if (request.action === 'newFeature') {
       // Handle it
     }
   });
   ```

4. **Update UI if needed**

5. **Test thoroughly**

### Adding a New Permission

1. Edit `manifest.json`:
   ```json
   "permissions": [
     "storage",
     "activeTab",
     "notifications"  // ← New permission
   ]
   ```

2. Rebuild: `yarn build`

3. Reload extension in Chrome

### Changing Styles

**Popup styles:**
Edit `src/popup/popup.css`

**Content script styles:**
Edit `src/content/content.css`

**Colors:**
Primary: `#667eea`
Secondary: `#764ba2`

### Adding Dependencies

```bash
# Using Yarn
yarn add package-name

# For dev dependencies
yarn add -D package-name
```

Then rebuild the extension.

## Best Practices

### 1. Error Handling
Always wrap Chrome API calls in try-catch:
```javascript
try {
  chrome.runtime.sendMessage({ action: 'test' }, (response) => {
    if (chrome.runtime.lastError) {
      console.error(chrome.runtime.lastError);
    }
  });
} catch (error) {
  console.error('Error:', error);
}
```

### 2. Async Operations
Use async/await for cleaner code:
```javascript
async function getData() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['data'], (result) => {
      resolve(result.data);
    });
  });
}
```

### 3. Performance
- Keep content scripts lightweight
- Use debouncing for frequent events
- Clean up event listeners

### 4. Security
- Validate all user inputs
- Use Content Security Policy
- Minimize permissions
- Never use `eval()`

## Testing

### Manual Testing
1. Build: `yarn build`
2. Load in Chrome
3. Test each feature
4. Check console for errors

### Testing Checklist
- [ ] Popup opens correctly
- [ ] All tabs work
- [ ] Data persists after reload
- [ ] Content script loads on pages
- [ ] Floating button appears
- [ ] Job scanning works
- [ ] Settings save correctly

## Debugging Tips

### Console Logging
Add logs strategically:
```javascript
console.log('[Popup] Button clicked');
console.log('[Background] Message received:', request);
console.log('[Content] Scanning page...');
```

### Chrome DevTools
- Use breakpoints in source code
- Check Network tab for API calls
- Monitor Console for errors
- Inspect Elements for styling

### Common Issues

**"Cannot read property of undefined"**
- Check if Chrome API is available
- Verify data exists before accessing

**"Extension context invalidated"**
- Happens after extension reload
- Refresh the page to fix

**Content script not injecting**
- Check `matches` in manifest.json
- Verify permissions
- Reload extension

## Building for Production

1. **Update version** in `manifest.json`:
   ```json
   "version": "1.1.0"
   ```

2. **Build optimized:**
   ```bash
   yarn build
   ```

3. **Test thoroughly**

4. **Package for Chrome Web Store:**
   ```bash
   cd dist
   zip -r ../ai-job-assistant.zip .
   ```

5. **Upload to Chrome Web Store**

## Performance Optimization

### Bundle Size
- Monitor bundle size: check `dist/` folder
- Remove unused dependencies
- Use code splitting if needed

### Lazy Loading
```javascript
const Component = React.lazy(() => import('./Component'));
```

### Memory Management
- Clean up intervals/timeouts
- Remove event listeners
- Limit stored data size

## Resources

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [React Documentation](https://react.dev/)
- [Webpack Documentation](https://webpack.js.org/)
- [Manifest V3 Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)

## Getting Help

If you encounter issues:
1. Check browser console
2. Review Chrome extension logs
3. Search Chrome Extension documentation
4. Check Stack Overflow

---

Happy coding! 🚀
