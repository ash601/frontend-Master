const { app, BrowserWindow, screen, globalShortcut } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  mainWindow = new BrowserWindow({
    width: 800,
    height: 400, // Enough height for the expanded cards to pop up
    // Position it at the bottom center
    x: Math.floor(width / 2 - 400),
    y: height - 420, 
    // THESE ARE THE MAGIC SETTINGS FOR THE MAC FLOATING APP
    transparent: true,      // Makes the window background completely invisible
    frame: false,           // Removes the Mac title bar and close buttons
    alwaysOnTop: true,      // Keeps it above all other apps
    hasShadow: false,       // Removes default Mac window shadows
    resizable: false,
    focusable: false,       // CRITICAL: Prevents the capsule from stealing focus from your active app (like your code editor) when you click it
    type: 'panel',          // Mac-specific: Treats it as a floating utility panel rather than a standard window
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Make it appear on ALL Mac screens/workspaces (even over fullscreen apps)
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });

  // Load the main interactive app
  mainWindow.loadFile('index.html');
  
  // Optional: Hide the dock icon so it feels more like a background utility
  if (app.dock) {
    app.dock.hide();
  }
}

app.whenReady().then(() => {
  createWindow();

  // Register a global shortcut listener
  globalShortcut.register('Option+Y', () => {
    if (mainWindow) {
      // Send a message to the frontend (index.html) that the shortcut was pressed
      mainWindow.webContents.send('trigger-red-glow');
    }
  });

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => {
  // Unregister all shortcuts when quitting
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
