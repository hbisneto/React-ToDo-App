// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

const isDev = false;

const { protocol } = require('electron');

app.whenReady().then(() => {
  protocol.registerFileProtocol('app', (request, callback) => {
    const requestPath = decodeURI(request.url.replace('app://', ''));
    const filePath = path.join(__dirname, 'build', requestPath);
    callback({ path: path.normalize(filePath) });
  });

  createWindow();
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      webSecurity: false,
    },
    show: false,
    titleBarStyle: 'hiddenInset',
  });

  if (isDev) {
    console.log('================================');
    console.log('>> App em modo de desenvolvimento <<');
    console.log('================================');
    win.loadURL('http://localhost:3000');
    win.webContents.openDevTools({ mode: 'detach' });
  } else {
    console.log('================================');
    console.log('>> App em modo de produção <<');
    console.log('================================');
    const prodIndex = path.join(__dirname, 'build', 'index.html');
    console.log('================================');
    console.log('>> Carregando via file:', prodIndex);
    console.log('================================');
    win.loadFile(prodIndex);
  }

  win.once('ready-to-show', () => {
    win.show();
  });

  win.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('[!]: Falha no carregamento:', errorCode, errorDescription);
    const prodIndex = path.join(__dirname, 'build', 'index.html');
    console.error('Tentando carregar de:', prodIndex);
    console.error('Arquivo existe?', fs.existsSync(prodIndex));
  });

  win.webContents.on('crashed', () => {
    console.error('[!]: O renderer process foi encerrado');
    app.quit();
  });
}

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});