<<<<<<< HEAD
# DevOps Cloud Demo

Aplicación web de demostración para implementar automatización CI/CD y despliegues en la nube. Esta primera versión establece la base de la aplicación, sus pruebas automatizadas y su empaquetado con Docker.

## Tecnologías utilizadas

- **Node.js** (>= 18.0.0)
- **JavaScript** (CommonJS en backend, ES6+ en frontend)
- **Express.js**
- **HTML5** y **CSS3**
- **Docker**

## Estructura del proyecto

```text
devops-cloud-demo/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── src/
│   └── server.js
├── test/
│   └── health.test.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
└── README.md
```

## Endpoints disponibles

- `GET /` — Interfaz web principal con el estado, versión, entorno y hora del servidor.
- `GET /health` — Verificación de estado (`HTTP 200` y `{ "status": "ONLINE", ... }`).
- `GET /api/info` — Metadatos de la aplicación (`name`, `description`, `status`, `version`, `environment`, `serverTime`).

## Instalación de dependencias

Desde la carpeta `devops-cloud-demo`:

```bash
npm install
```

## Ejecución local

Para iniciar el servidor en el puerto predeterminado (`3000`):

```bash
npm start
```

Luego abre `http://localhost:3000` en tu navegador.

Puedes cambiar el puerto mediante la variable de entorno `PORT`:

```bash
# Linux / macOS
PORT=8080 npm start

# Windows (PowerShell)
$env:PORT=8080; npm start
```

## Ejecución de pruebas

Las pruebas utilizan el runner nativo de Node.js (`node --test`):

```bash
npm test
```

## Construcción y ejecución con Docker

### 1. Construir la imagen

```bash
docker build -t devops-cloud-demo .
```

### 2. Ejecutar el contenedor

```bash
docker run --rm -p 3000:3000 --name devops-cloud-demo devops-cloud-demo
```

La aplicación quedará disponible en `http://localhost:3000`.

Si deseas especificar un nombre de entorno distinto al predeterminado del contenedor (`PRODUCTION`):

```bash
docker run --rm -p 3000:3000 -e APP_ENV=DEVELOPMENT --name devops-cloud-demo devops-cloud-demo
```

## Pipeline CI (GitHub Actions)

El flujo de integración continua está definido en `.github/workflows/ci.yml` y se ejecuta automáticamente en cada `push` y `pull_request`:

1. **`test`**: Instala dependencias en Node.js 20 y ejecuta `npm test`.
2. **`docker-security`** (depende de `test`): Construye la imagen Docker, realiza una prueba rápida contra `/health` y `/api/info`, y analiza la imagen con **Trivy** buscando vulnerabilidades `CRITICAL` y `HIGH` corregibles.

=======
# CI---DevOps-Cloud-Demo
soso
>>>>>>> origin/main
