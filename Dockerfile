# 1) Compila la landing de Angular (HTML prerenderizado).
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2) Imagen final: solo el servidor y la compilación.
FROM node:20-alpine
WORKDIR /app
COPY package.json serve.mjs ./
COPY --from=build /app/dist ./dist
ENV PORT=4173
EXPOSE 4173
CMD ["node", "serve.mjs"]
