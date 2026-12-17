async function loadServerInfo() {
  const statusEl = document.getElementById('status');
  const versionEl = document.getElementById('version');
  const envBadgeEl = document.getElementById('environment');
  const envCardEl = document.getElementById('env-card');
  const descriptionEl = document.getElementById('description');
  const serverTimeEl = document.getElementById('server-time');
  const serverTimeIsoEl = document.getElementById('server-time-iso');

  try {
    const response = await fetch('/api/info');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const formattedDate = new Intl.DateTimeFormat('es-ES', {
      dateStyle: 'medium',
      timeStyle: 'medium',
    }).format(new Date(data.serverTime));

    statusEl.textContent = data.status;
    versionEl.textContent = data.version;
    envBadgeEl.textContent = data.environment;
    envCardEl.textContent = data.environment;
    descriptionEl.textContent = data.description;
    serverTimeEl.textContent = formattedDate;
    serverTimeIsoEl.textContent = `ISO: ${data.serverTime}`;
  } catch (error) {
    statusEl.textContent = 'ERROR';
    serverTimeEl.textContent = 'No disponible';
    serverTimeIsoEl.textContent = `Error al consultar /api/info (${error.message})`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadServerInfo();

  const refreshBtn = document.getElementById('refresh-btn');
  refreshBtn.addEventListener('click', loadServerInfo);
});
