FROM node:alpine3.25

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev && npm cache clean --force

COPY . .

ENV NODE_ENV=production

USER node

EXPOSE 3000

CMD ["node", "src/server.js"]