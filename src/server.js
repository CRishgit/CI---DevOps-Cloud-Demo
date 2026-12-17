const path = require('path');
const express = require('express');
const { version } = require('../package.json');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

function getEnvironment() {
  return (process.env.APP_ENV || process.env.NODE_ENV || 'DEVELOPMENT').toUpperCase();
}

function getAppInfo() {
  return {
    name: 'DevOps Cloud Demo',
    description:
      'Aplicación de demostración para implementar automatización CI/CD y despliegues en la nube',
    status: 'ONLINE',
    version,
    environment: getEnvironment(),
    serverTime: new Date().toISOString(),
  };
}

app.disable('x-powered-by');
app.use(express.static(PUBLIC_DIR));

app.get('/', (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ONLINE',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/info', (_req, res) => {
  res.status(200).json(getAppInfo());
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`DevOps Cloud Demo listening on http://localhost:${PORT}`);
  });
}

module.exports = { app, getAppInfo };
