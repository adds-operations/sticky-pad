/**
 * StickyPad — Electron Main Process (Standalone Widget)
 * Saves notes locally to ~/Documents/StickyPad/notes/
 */

const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

// ── Storage Paths ──
const NOTES_DIR = path.join(app.getPath('documents'), 'StickyPad', 'notes');

function ensureDirs() {
  fs.mkdirSync(NOTES_DIR, { recursive: true });
}

// ── Window References ──
let widgetWindow = null;
const windowTypeMap = new Map();

// ── Create Widget Window ──
function createWidgetWindow() {
  if (widgetWindow && !widgetWindow.isDestroyed()) {
    widgetWindow.focus();
    return;
  }

  const { width: screenW } = screen.getPrimaryDisplay().workAreaSize;

  widgetWindow = new BrowserWindow({
    width: 380,
    height: 440,
    x: screenW - 400,
    y: 60,
    frame: false,
    transparent: true,
    hasShadow: false,
    resizable: true,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    type: 'panel',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  widgetWindow.setAlwaysOnTop(true, 'screen-saver', 1);
  widgetWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });

  windowTypeMap.set(widgetWindow.webContents.id, 'widget');
  widgetWindow.loadFile(path.join(__dirname, 'src', 'widget', 'index.html'));

  widgetWindow.on('closed', () => {
    if (widgetWindow && !widgetWindow.isDestroyed()) {
      windowTypeMap.delete(widgetWindow.webContents.id);
    }
    widgetWindow = null;
  });
}

// ── File System Helpers ──

function noteFilePath(id) {
  return path.join(NOTES_DIR, `${id}.json`);
}

function saveNoteToDisk(noteData) {
  ensureDirs();
  const filePath = noteFilePath(noteData.id);
  noteData.updatedAt = new Date().toISOString();
  fs.writeFileSync(filePath, JSON.stringify(noteData, null, 2), 'utf8');
  return noteData;
}

function loadAllNotes() {
  ensureDirs();
  const files = fs.readdirSync(NOTES_DIR).filter(f => f.endsWith('.json'));
  const notes = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(NOTES_DIR, file), 'utf8');
      notes.push(JSON.parse(raw));
    } catch (err) {
      console.error(`Failed to read note ${file}:`, err.message);
    }
  }
  // Sort by updatedAt descending
  notes.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  return notes;
}

function loadNoteById(id) {
  const filePath = noteFilePath(id);
  if (!fs.existsSync(filePath)) return null;
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to load note ${id}:`, err.message);
    return null;
  }
}

function deleteNoteFromDisk(id) {
  const filePath = noteFilePath(id);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return true;
  }
  return false;
}

// ── IPC Handlers ──

// Note CRUD
ipcMain.handle('save-note', (_event, noteData) => {
  try {
    const saved = saveNoteToDisk(noteData);
    // Notify all windows that a note was saved
    BrowserWindow.getAllWindows().forEach(win => {
      if (!win.isDestroyed()) {
        win.webContents.send('note-saved', saved);
      }
    });
    return saved;
  } catch (err) {
    console.error('Failed to save note:', err.message);
    return null;
  }
});

ipcMain.handle('load-notes', () => {
  try {
    return loadAllNotes();
  } catch (err) {
    console.error('Failed to load notes:', err.message);
    return [];
  }
});

ipcMain.handle('load-note', (_event, id) => {
  try {
    return loadNoteById(id);
  } catch (err) {
    console.error('Failed to load note:', err.message);
    return null;
  }
});

ipcMain.handle('delete-note', (_event, id) => {
  try {
    return deleteNoteFromDisk(id);
  } catch (err) {
    console.error('Failed to delete note:', err.message);
    return false;
  }
});

// PDF export
ipcMain.handle('export-to-pdf', async (_event, noteData) => {
  const safeTitle = (noteData.title || 'Untitled Note').replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const pdfPath = path.join(NOTES_DIR, `${safeTitle}_${Date.now()}.pdf`);
  
  const win = new BrowserWindow({ 
    show: false, 
    webPreferences: { nodeIntegration: false, contextIsolation: true }
  });
  
  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <style>
      body {
        font-family: 'Inter', -apple-system, sans-serif;
        padding: 40px;
        color: #333;
        line-height: 1.6;
        font-size: 14px;
      }
      h1 { font-size: 24px; border-bottom: 1px solid #ccc; padding-bottom: 10px; margin-bottom: 20px; }
      .content { white-space: pre-wrap; overflow-wrap: break-word; }
    </style>
  </head>
  <body>
    <h1>${noteData.title || 'Untitled Note'}</h1>
    <div class="content">${noteData.content}</div>
  </body>
  </html>
  `;
  
  await win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(htmlContent)}`);
  
  try {
    const data = await win.webContents.printToPDF({
      printBackground: true,
      margins: { marginType: 'printableArea' }
    });
    fs.writeFileSync(pdfPath, data);
    win.destroy();
    return pdfPath;
  } catch (err) {
    console.error("Failed to generate PDF:", err);
    win.destroy();
    return null;
  }
});

// Audio (stub — returns paths in the notes directory)
ipcMain.handle('save-audio', (_event, noteId, buffer) => {
  try {
    ensureDirs();
    const audioPath = path.join(NOTES_DIR, `${noteId}.webm`);
    const data = Buffer.from(buffer);
    fs.writeFileSync(audioPath, data);
    return audioPath;
  } catch (err) {
    console.error('Failed to save audio:', err.message);
    return null;
  }
});

ipcMain.handle('get-audio-path', (_event, noteId) => {
  const audioPath = path.join(NOTES_DIR, `${noteId}.webm`);
  if (fs.existsSync(audioPath)) return audioPath;
  return null;
});

// Window management
ipcMain.handle('open-widget', (_event, _noteId) => {
  createWidgetWindow();
  return true;
});

ipcMain.handle('close-widget', () => {
  try {
    if (widgetWindow && !widgetWindow.isDestroyed()) {
      const win = widgetWindow;
      widgetWindow = null; // Clear reference first to prevent double-close
      win.close();
    }
  } catch (err) {
    console.error('Error closing widget:', err.message);
    widgetWindow = null;
  }
  return true;
});

ipcMain.handle('minimize-window', (event) => {
  try {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win && !win.isDestroyed()) {
      win.minimize();
    }
  } catch (err) {
    console.error('Error minimizing window:', err.message);
  }
  return true;
});

ipcMain.handle('get-window-type', (event) => {
  return windowTypeMap.get(event.sender.id) || 'unknown';
});

ipcMain.handle('get-notes-dir', () => {
  return NOTES_DIR;
});

// ── App Lifecycle ──

app.whenReady().then(() => {
  ensureDirs();
  createWidgetWindow();

  if (process.platform === 'darwin') {
    try {
      const iconPath = path.join(__dirname, 'assets', 'icon.png');
      if (fs.existsSync(iconPath)) {
        app.dock.setIcon(iconPath);
      }
    } catch (err) {
      console.error('Could not set dock icon:', err.message);
    }
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWidgetWindow();
    } else if (widgetWindow && !widgetWindow.isDestroyed()) {
      widgetWindow.focus();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
