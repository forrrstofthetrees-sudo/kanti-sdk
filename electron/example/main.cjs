const {app, BrowserWindow} = require("electron")
const path = require("node:path")
function openReader() {
  const window = new BrowserWindow({
    width: 520, height: 280,
    webPreferences: {sandbox:true, nodeIntegration:false, contextIsolation:true}
  })
  window.loadFile(path.join(__dirname, "dist", "index.html"))
}
app.whenReady().then(() => {
  openReader()
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) openReader()
  })
})
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit()
})
