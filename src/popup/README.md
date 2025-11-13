# Popup Component Architecture

## 📁 File Structure

```
src/popup/
├── Popup.jsx                    # Main component (refactored)
├── index.jsx                    # Entry point
├── popup.css                    # Styles
├── popup.html                   # HTML template
├── components/                  # UI Components
│   ├── HomeTab.jsx             # Home tab component
│   ├── JobsTab.jsx             # Jobs list component
│   └── SettingsTab.jsx         # Settings component
├── hooks/                       # Custom React hooks
│   ├── useStorage.js           # Chrome storage management
│   ├── useEmailGenerator.js    # Email generation logic
│   └── usePageScanner.js       # Page scanning logic
└── utils/                       # Utility functions
    ├── emailTemplates.js       # Email template generation
    └── fileUtils.js            # File download & clipboard utils
```

## 🎯 Custom Hooks

### `useStorage()`
Manages Chrome local storage for:
- Job data
- User settings
- User profile (name, email, phone)

**Returns:**
```js
{
  jobData,           // Array of saved jobs
  settings,          // App settings
  userProfile,       // User profile data
  saveSettings,      // Function to save settings
  saveUserProfile,   // Function to save profile
  addJob            // Function to add a job
}
```

### `useEmailGenerator(userProfile)`
Handles email generation with AI and template fallback.

**Parameters:**
- `userProfile`: User's contact information

**Returns:**
```js
{
  emailDraft,        // Generated email content
  isGenerating,      // Loading state
  generateEmailDraft // Function to generate email
}
```

### `usePageScanner(onJobScanned)`
Scans the current page for job information.

**Parameters:**
- `onJobScanned`: Callback function when scan completes

**Returns:**
```js
{
  scannedData,  // Scanned job information
  scanPage      // Function to trigger scan
}
```

## 🧩 Components

### `HomeTab`
Main interface with quick actions, scanned data display, and email draft.

**Props:**
- `scannedData`: Current scanned job data
- `emailDraft`: Generated email content
- `isGenerating`: Loading state
- `jobData`: All saved jobs
- `onScanPage`: Scan page handler
- `onGenerateEmail`: Generate email handler
- `onCopyEmail`: Copy to clipboard handler
- `onDownloadEmail`: Download file handler

### `JobsTab`
Displays list of saved jobs.

**Props:**
- `jobData`: Array of saved jobs

### `SettingsTab`
User profile and app settings.

**Props:**
- `settings`: App settings object
- `userProfile`: User profile object
- `onSaveSettings`: Settings save handler
- `onSaveUserProfile`: Profile save handler

## 🛠 Utility Functions

### `emailTemplates.js`
- `generateTemplateEmail(jobInfo, userProfile)`: Creates template-based emails

### `fileUtils.js`
- `downloadTextFile(content, filename)`: Downloads text as a file
- `copyToClipboard(text)`: Copies text to clipboard

## 🚀 Benefits of Refactoring

1. **Separation of Concerns**: Logic separated into hooks, utils, and components
2. **Reusability**: Hooks and utilities can be reused across components
3. **Maintainability**: Easier to locate and fix bugs
4. **Testability**: Individual functions can be tested independently
5. **Readability**: Main component is now ~100 lines instead of 475
6. **Scalability**: Easy to add new features without cluttering main component

## 📝 Usage Example

```jsx
import { useStorage } from './hooks/useStorage';
import { useEmailGenerator } from './hooks/useEmailGenerator';

const MyComponent = () => {
  const { userProfile, saveUserProfile } = useStorage();
  const { emailDraft, generateEmailDraft } = useEmailGenerator(userProfile);
  
  // Use the hooks...
};
```

## 🔄 Migration Notes

- Old Popup.jsx backed up as `Popup-old.jsx`
- All functionality preserved
- No changes to external APIs or storage structure
- Backward compatible with existing data
