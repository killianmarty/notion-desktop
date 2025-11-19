const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "Gemini",
    icon: path.join(__dirname, 'assets/icon.png'),
    backgroundColor: '#000000',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    },
  });

  win.loadURL('https://notion.so');
  win.removeMenu();


  const allowedDomains = [
    'notion.com',
    'notion.so',
    'accounts.google.com',
    'consent.google.com'
  ];


  function isAllowedDomain(url) {
    try {
      const { hostname } = new URL(url);
      return allowedDomains.some(domain => hostname.endsWith(domain));
    } catch {
      return false;
    }
  }


  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedDomain(url)) {
      return { action: 'allow' };
    } else {
      shell.openExternal(url);
      return { action: 'deny' };
    }
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (!isAllowedDomain(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
