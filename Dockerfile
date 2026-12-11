# Etapa 1: compila el sitio estático (Astro escribe en dist/).
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Etapa 2: solo nginx sirviendo dist/.
FROM nginx:1.29-alpine
COPY deploy/nginx/contenedor.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
