const { contextBridge } = require("electron");

// Expose only the small amount of desktop information the UI needs.
contextBridge.exposeInMainWorld("nova", {
  platform: process.platform
});
