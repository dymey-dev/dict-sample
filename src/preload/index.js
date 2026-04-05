const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  readFile: () => ipcRenderer.invoke('read-my-file'),
  
  // Add more IPC handlers here as your app grows
  // Example: sendMessage: (channel, data) => ipcRenderer.send(channel, data)
});
