module.exports = {
  app: {
    title: "Dict App",
    minWidth: 800,
    minHeight: 600,
    defaultWidth: 1200,
    defaultHeight: 800,
  },
  window: {
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  },
  development: {
    openDevTools: false,
  },
};
