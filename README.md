# Dict App

A modern Electron desktop application built with a clean and scalable architecture.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run the app
npm start

# Run in development mode
npm run dev
```

## 📁 Project Structure

```
dict/
├── src/                      # Source code
│   ├── main/                 # Main process (Node.js)
│   │   ├── index.js          # Entry point for main process
│   │   └── ipc-handlers.js   # IPC communication handlers
│   ├── preload/              # Preload scripts
│   │   └── index.js          # Secure bridge between main and renderer
│   └── renderer/             # Renderer process (UI)
│       └── index.html        # Main HTML file
├── assets/                   # Static assets
│   ├── css/                  # Stylesheets
│   │   └── styles.css        # Global styles
│   └── js/                   # Renderer JavaScript
│       └── renderer.js       # UI logic
├── config/                   # Configuration files
│   └── app.config.js         # App configuration
├── package.json              # Project metadata and scripts
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

## 🏗️ Architecture

### Main Process (`src/main/`)
- Runs in Node.js environment
- Manages application lifecycle and windows
- Handles file system operations
- Sets up IPC communication channels

### Preload Script (`src/preload/`)
- Securely exposes APIs to renderer
- Uses `contextBridge` for safe isolation
- No direct access to Node.js from renderer

### Renderer Process (`src/renderer/` + `assets/`)
- Browser UI (HTML/CSS/JS)
- Communicates with main process via IPC
- Clean separation of concerns

### Configuration (`config/`)
- Centralized app settings
- Easy to modify window sizes, features, etc.

## 🎯 Key Features

- ✅ **Security First**: Context isolation and disabled nodeIntegration
- ✅ **Modular Architecture**: Separated concerns for easy maintenance
- ✅ **Scalable Structure**: Easy to add new features and modules
- ✅ **Modern UI**: Clean, responsive interface with gradients
- ✅ **Error Handling**: Proper try-catch blocks and user feedback

## 🛠️ Adding New Features

### Add New IPC Handler
1. Add handler in `src/main/ipc-handlers.js`
2. Expose API in `src/preload/index.js`
3. Use in renderer via `window.electronAPI.yourMethod()`

### Add New Styles
1. Add CSS to `assets/css/styles.css`
2. Or create new CSS file and link in HTML

### Add New Pages/Views
1. Create HTML in `src/renderer/`
2. Add corresponding JS in `assets/js/`
3. Update main process to load new pages

## 📝 Development Tips

- Enable DevTools: Uncomment line 21 in `src/main/index.js`
- Use `npm run dev` for development with environment variables
- Check console logs for debugging
- Follow the existing file structure pattern

## 🔒 Security Best Practices

- Context isolation is enabled
- Node integration is disabled
- All IPC goes through preload scripts
- No direct Node.js access from renderer

## 📦 Building for Production

(Add build tools like electron-builder when ready to distribute)

```bash
# Example: npm install --save-dev electron-builder
# Then add build script to package.json
```

## 🤝 Contributing

1. Follow the existing code structure
2. Add comments for complex logic
3. Test in both development and production modes

## 📄 License

ISC
