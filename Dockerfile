FROM node:20-alpine

WORKDIR /app
COPY package.json serve.mjs ./
COPY site ./site

ENV PORT=4173
EXPOSE 4173

CMD ["node", "serve.mjs"]
