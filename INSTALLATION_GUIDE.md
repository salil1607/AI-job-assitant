# 📸 How to Load the Extension in Chrome - Visual Guide

## Step-by-Step Instructions with Screenshots

### Step 1: Open Chrome Extensions Page

**Method 1:** Type in the address bar:
```
chrome://extensions/
```

**Method 2:** Click the three dots menu → More Tools → Extensions

---

### Step 2: Enable Developer Mode

Look for the "Developer mode" toggle in the **top-right corner** of the page.

Click it to turn it **ON** (it should turn blue/purple).

```
┌─────────────────────────────────────────────────────┐
│ Extensions                                          │
│                                          Developer mode │
│                                          [●────────]  │ ← Toggle ON
└─────────────────────────────────────────────────────┘
```

---

### Step 3: Click "Load Unpacked"

After enabling Developer mode, you'll see new buttons appear:

```
┌─────────────────────────────────────────────────────┐
│ [Load unpacked] [Pack extension] [Update]          │ ← Click here
└─────────────────────────────────────────────────────┘
```

Click **"Load unpacked"**

---

### Step 4: Select the `dist` Folder

A file browser window will open.

Navigate to your project and select the **`dist`** folder:

```
/Users/salilsahu/Desktop/projects/React/ai-job-assistant/dist
```

**IMPORTANT:** Select the `dist` folder, NOT the project root!

```
ai-job-assistant/
├── src/
├── node_modules/
├── dist/              ← Select THIS folder
├── package.json
└── ...
```

---

### Step 5: Extension Loaded! 🎉

You should now see your extension in the list:

```
┌─────────────────────────────────────────────────────┐
│ 🤖 AI Job Assistant                                 │
│    Version 1.0.0                                     │
│    ID: abc123def456...                              │
│                                                      │
│    [Details] [Remove] [Errors]                      │
│                                                      │
│    ○ Service worker (Inactive)                       │
│    □ Allow in incognito                             │
│    □ Collect errors                                 │
└─────────────────────────────────────────────────────┘
```

The extension icon (🤖) should also appear in your Chrome toolbar!

---

### Step 6: Pin the Extension (Optional)

To keep the extension visible:

1. Click the **puzzle piece icon** (🧩) in Chrome toolbar
2. Find "AI Job Assistant" in the list
3. Click the **pin icon** (📌) next to it

Now it will always be visible!

---

## Testing the Extension

### Test 1: Open the Popup

Click the extension icon (🤖) in your toolbar.

You should see:
- Beautiful purple/blue gradient popup
- Three tabs: Home, Jobs, Settings
- Quick action buttons

### Test 2: Visit a Job Posting

1. Go to any job posting site (LinkedIn, Indeed, Glassdoor)
2. Open a job posting
3. Look for the **floating robot button (🤖)** in the bottom-right
4. Click it to scan the job posting

### Test 3: Check Storage

1. Click the extension icon
2. Go to the "Jobs" tab
3. You should see any saved job postings

---

## Troubleshooting

### ❌ Extension Won't Load

**Error: "Manifest file is missing or unreadable"**
- Solution: Make sure you selected the `dist` folder, not `src`
- Run `yarn build` to create/update the dist folder

**Error: "Failed to load extension"**
- Check Chrome console for specific errors
- Verify `manifest.json` is valid JSON
- Make sure all files were built correctly

### ❌ Icons Not Showing

**Extension icon is blank:**
- SVG icons should work in Chrome 90+
- If not, convert to PNG: `cd src/icons && ./convert-icons.sh`
- Or use online converter for SVG → PNG

### ❌ Popup Won't Open

**Nothing happens when clicking icon:**
- Check Chrome DevTools for errors
- Right-click icon → Inspect popup
- Look for JavaScript errors in console

### ❌ Content Script Not Working

**Floating button doesn't appear:**
- Check the page URL matches `manifest.json` patterns
- Reload the webpage after loading extension
- Check browser console for errors

---

## Reloading After Changes

When you make code changes:

1. **Rebuild the extension:**
   ```bash
   yarn build
   ```

2. **Reload in Chrome:**
   - Go to `chrome://extensions/`
   - Find your extension
   - Click the **circular reload icon** (🔄)

3. **Refresh any open tabs** where you're testing

---

## Uninstalling

To remove the extension:

1. Go to `chrome://extensions/`
2. Find "AI Job Assistant"
3. Click **"Remove"**
4. Confirm

---

## Alternative: Load Using Drag & Drop

You can also:

1. Open `chrome://extensions/` with Developer mode ON
2. Open your `dist` folder in Finder
3. **Drag the entire `dist` folder** onto the Chrome extensions page
4. Drop it!

---

## Keyboard Shortcuts (Optional)

To add a keyboard shortcut:

1. Go to `chrome://extensions/shortcuts`
2. Find "AI Job Assistant"
3. Click in the shortcut field
4. Press your desired key combination (e.g., `Ctrl+Shift+J`)

---

## Development Tips

### Console Logs

**View popup logs:**
- Right-click extension icon → "Inspect popup"

**View background logs:**
- Go to `chrome://extensions/`
- Click "Service Worker" under your extension

**View content script logs:**
- Open DevTools on any webpage
- Look in Console tab

### Live Debugging

While the popup is open:
- Right-click → "Inspect"
- Use React DevTools extension for better debugging
- Set breakpoints in Sources tab

---

## Success Checklist

✅ Developer mode enabled  
✅ Extension loaded from `dist` folder  
✅ Extension icon appears in toolbar  
✅ Popup opens when clicked  
✅ All three tabs work (Home, Jobs, Settings)  
✅ Floating button appears on web pages  
✅ Job scanning works  
✅ Data persists after closing popup  

---

## Need Help?

1. Check `README.md` for full documentation
2. Review `QUICKSTART.md` for setup issues
3. Read `DEVELOPMENT.md` for debugging tips
4. Check Chrome Extension documentation

---

## 🎉 You're All Set!

Your AI Job Assistant is now running in Chrome!

**Try it out:**
1. Visit LinkedIn Jobs, Indeed, or Glassdoor
2. Open a job posting
3. Click the 🤖 button or extension icon
4. Watch the magic happen!

---

**Happy Job Hunting! 🎯**

*Last Updated: November 13, 2025*
