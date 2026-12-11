# Despliegue de AppSirius

Producción: <https://apps.iamsirius.cl>, en el VPS propio, usuario `sirius`.

## Piezas

| Archivo | Qué hace |
|---|---|
| `Dockerfile` | Dos etapas: `node:24-alpine` compila con `npm run build` y `nginx:alpine` sirve `dist/`. |
| `docker-compose.yml` | Publica el contenedor `appsirius` solo en `127.0.0.1:9006`. |
| `deploy/nginx/contenedor.conf` | nginx del contenedor: `no-cache` para todo (HTML, `sw.js`, manifiesto) y `immutable` para `/_astro/*`. |
| `deploy/nginx/apps.iamsirius.cl.conf` | Bloque `server` del nginx del host: HTTPS con el certificado de origen de Cloudflare y proxy a `127.0.0.1:9006`. |

La caché importa: si el navegador guarda un `sw.js` o un `index.html` viejo, la PWA queda pegada en la versión
anterior. Por eso solo los archivos con hash en el nombre (`/_astro/*`) son `immutable`.

## Primera vez

```bash
cd ~
git clone https://github.com/ViceAguilera/SiriusApps.git appsirius
cd appsirius
docker compose up -d --build
curl -I http://127.0.0.1:9006/          # 200, Cache-Control: no-cache
```

DNS en Cloudflare (zona `iamsirius.cl`): registro `A` `apps` → `154.38.185.80`, **con proxy** (nube naranja),
igual que `tools` (el modo SSL/TLS de la zona ya sirve para tools; no se toca).

nginx del host (con sudo). El certificado es el de origen de Cloudflare para `*.iamsirius.cl` que ya usan
tools y portfolio (`/home/sirius/portfolio/ssl/yeipi.pem`): no hay certbot.

```bash
sudo cp deploy/nginx/apps.iamsirius.cl.conf /etc/nginx/sites-available/apps.iamsirius.cl
sudo ln -s /etc/nginx/sites-available/apps.iamsirius.cl /etc/nginx/sites-enabled/apps.iamsirius.cl
sudo nginx -t && sudo systemctl reload nginx
curl -I https://apps.iamsirius.cl                    # 200
```

## Actualizar

```bash
cd ~/appsirius
git pull
docker compose up -d --build
docker image prune -f   # borra las imágenes viejas que quedan colgando
```

## Probar en local

```bash
docker compose up -d --build
curl -I http://127.0.0.1:9006/sw.js     # Cache-Control: no-cache
docker compose down
```
