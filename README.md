# Nod3 Studio Landing

Landing page fullstack para Nod3 Studio: React + Vite en frontend y Node.js + Express en backend, preparada para desplegarse como un solo Web Service en Render.

## Stack

- React + Vite
- Framer Motion
- CSS moderno sin Tailwind
- Node.js + Express
- `GET /api/health`
- `POST /api/leads`
- Express sirviendo `client/dist` en producción

## Estructura

```txt
server/
  index.js
client/
  package.json
  vite.config.js
  src/
    App.jsx
    main.jsx
    styles.css
    assets/
package.json
render.yaml
.env.example
README.md
```

## Correr localmente

```bash
npm install
npm install --prefix client
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5050`

Health check:

```bash
curl http://localhost:5050/api/health
```

## Probar producción local

```bash
npm install
npm run build
NODE_ENV=production npm start
```

Abre `http://localhost:5000` o el puerto que definas con `PORT`.

## Formulario

El formulario hace `POST /api/leads` con:

```json
{
  "name": "Nombre",
  "company": "Empresa",
  "whatsapp": "+52...",
  "industry": "Giro",
  "automationGoal": "Qué quiere automatizar"
}
```

Por ahora el backend valida campos, imprime el lead en consola y responde JSON. Está listo para conectar después con PostgreSQL, Google Sheets, email o un CRM.

## Subir a GitHub

```bash
git init
git add .
git commit -m "Initial Nod3 Studio landing"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

## Desplegar en Render

1. En Render, crea un nuevo `Web Service`.
2. Conecta el repositorio de GitHub.
3. Usa estos comandos:

```bash
Build command: npm install && npm run build
Start command: npm start
```

4. Variables de entorno:

```txt
NODE_ENV=production
```

Render asigna `PORT` automáticamente.

También puedes usar el archivo `render.yaml` desde Blueprint.

## Conectar dominio de GoDaddy a Render

1. En Render, entra al Web Service.
2. Ve a `Settings` > `Custom Domains`.
3. Agrega tu dominio, por ejemplo `nod3studio.com`.
4. Render te mostrará los registros DNS necesarios.
5. En GoDaddy, abre tu dominio y entra a `DNS`.
6. Para dominio raíz, configura el `A record` que Render indique.
7. Para `www`, configura el `CNAME` apuntando al host que Render indique.
8. Espera la propagación DNS.
9. En Render, verifica el dominio y activa/espera el certificado SSL automático.

## Assets de marca

La landing usa el isotipo real en `client/src/assets/isotipo-nod3.png` y también lo carga como favicon de la pestaña con `client/src/assets/favicon.png`.

Puedes agregar otros materiales de marca en `client/src/assets/` para futuras iteraciones:

- `logo-nod3.png`
- `anuncio-nod3.jpeg`
