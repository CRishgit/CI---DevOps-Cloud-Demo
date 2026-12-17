FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

COPY public ./public
COPY src ./src

RUN chown -R node:node /app
USER node

EXPOSE 3000

CMD ["npm", "start"]
