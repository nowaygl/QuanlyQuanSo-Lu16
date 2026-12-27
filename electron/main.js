const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1340,
    height: 840,
    minWidth: 940,
    minHeight: 620,
    title: 'Quản Lý Quân Số - Đại đội 6 - Tiểu đoàn 2 - Lữ đoàn 16',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    backgroundColor: '#132816',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  Menu.setApplicationMenu(null);
  mainWindow.loadFile(path.join(__dirname, '..', 'www', 'index.html'));

  // Handle file downloads (Word, Excel, CSV, JSON) with native Windows Save dialog
  mainWindow.webContents.session.on('will-download', (event, item) => {
    const fileName = item.getFilename();
    const defaultPath = path.join(app.getPath('downloads'), fileName);
    item.setSaveDialogOptions({
      title: 'Lưu tệp báo cáo / dữ liệu',
      defaultPath: defaultPath
    });
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (mainWindow === null) createWindow();
});
