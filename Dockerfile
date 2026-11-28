# Etapa 1: compilar el sitio. Vite 8 requiere Node ^20.19.0 o >=22.12.0.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Etapa 2: servir solo los archivos estáticos.
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
