# The game server boots Vite from source (`server/start.mjs` calls `createServer`), so
# Vite is needed at run time even though it is a devDependency. Do not prune dev deps.
FROM node:22-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

ENV WATCHTOWER_PORT=8080 \
    WATCHTOWER_DIST=dist

EXPOSE 8080

CMD ["node", "server/start.mjs"]
