const { ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

function setupFileHandlers() {
  ipcMain.handle('read-my-file', async () => {
    try {
      const filePath = path.join(__dirname, '../../test.txt');
      const content = fs.readFileSync(filePath, 'utf8');
      return content;
    } catch (error) {
      console.error('Error reading file:', error);
      throw error;
    }
  });
}

module.exports = { setupFileHandlers };
