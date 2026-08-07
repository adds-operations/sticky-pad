/**
 * StickyPad — Preload Script
 * Secure IPC bridge between renderer and main process.
 * Uses contextBridge to expose a safe electronAPI.
 */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // ── Note CRUD ──
  saveNote: (noteData) => ipcRenderer.invoke('save-note', noteData),
  exportToPDF: (noteData) => ipcRenderer.invoke('export-to-pdf', noteData),
  loadNotes: () => ipcRenderer.invoke('load-notes'),
  loadNote: (id) => ipcRenderer.invoke('load-note', id),
  deleteNote: (id) => ipcRenderer.invoke('delete-note', id),

  // ── Audio ──
  saveAudio: (noteId, buffer) => ipcRenderer.invoke('save-audio', noteId, buffer),
  getAudioPath: (noteId) => ipcRenderer.invoke('get-audio-path', noteId),

  // ── Window management ──
  openWidget: (noteId) => ipcRenderer.invoke('open-widget', noteId || null),
  closeWidget: () => ipcRenderer.invoke('close-widget'),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),

  // ── Events from main process ──
  onNoteData: (callback) => {
    ipcRenderer.on('note-data', (_event, data) => callback(data));
  },
  onNoteSaved: (callback) => {
    ipcRenderer.on('note-saved', (_event, data) => callback(data));
  },
  onRefreshNotes: (callback) => {
    ipcRenderer.on('refresh-notes', () => callback());
  },

  // ── Utility ──
  getWindowType: () => ipcRenderer.invoke('get-window-type'),
  getNotesDir: () => ipcRenderer.invoke('get-notes-dir'),
});
