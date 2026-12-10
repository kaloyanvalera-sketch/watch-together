FROM node:24-alpine

ENV NODE_ENV=production
ENV PORT=3000
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund

COPY --chown=node:node server.js catalog-service.js telegram-bot.js app.js catalog.js movies.js index.html styles.css ./
USER node
EXPOSE 3000
CMD ["node", "server.js"]
