# Despliegue de AppSirius

Producción: <https://apps.iamsirius.cl>, en el VPS propio, usuario `sirius`.

## Piezas

| Archivo | Qué hace |
|---|---|
| `Dockerfile` | Dos etapas: `node:24-alpine` compila con `npm run build` y `nginx:alpine` sirve `dist/`. |
| `docker-compose.yml` | Publica el contenedor `appsirius` solo en `127.0.0.1:9004`. |
| `deploy/nginx/contenedor.conf` | nginx del contenedor: `no-cache` para todo (HTML, `sw.js`, manifiesto) y `immutable` para `/_astro/*`. |
| `deploy/nginx/apps.iamsirius.cl.conf` | Bloque `server` del nginx del host: HTTPS con Let's Encrypt y proxy a `127.0.0.1:9004`. |

La caché importa: si el navegador guarda un `sw.js` o un `index.html` viejo, la PWA queda pegada en la versión
anterior. Por eso solo los archivos con hash en el nombre (`/_astro/*`) son `immutable`.

## Primera vez

```bash
cd ~/apps   # carpeta donde viven los demás proyectos (ajustar)
git clone https://github.com/ViceAguilera/SiriusApps.git appsirius
cd appsirius
docker compose up -d --build
curl -I http://127.0.0.1:9004/          # 200, Cache-Control: no-cache
```

nginx del host (con sudo):

```bash
sudo cp deploy/nginx/apps.iamsirius.cl.conf /etc/nginx/sites-available/apps.iamsirius.cl
sudo certbot certonly --nginx -d apps.iamsirius.cl   # obtiene el certificado sin tocar la config
sudo ln -s /etc/nginx/sites-available/apps.iamsirius.cl /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
curl -I https://apps.iamsirius.cl                    # 200
```

El DNS de `apps.iamsirius.cl` apunta directo a la IP del VPS (sin proxy de Cloudflare).

## Actualizar

```bash
cd ~/apps/appsirius
git pull
docker compose up -d --build
docker image prune -f   # borra las imágenes viejas que quedan colgando
```

## Probar en local

```bash
docker compose up -d --build
curl -I http://127.0.0.1:9004/sw.js     # Cache-Control: no-cache
docker compose down
```
