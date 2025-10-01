FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
COPY .env ./
COPY . .

RUN npm ci --only=production

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
RUN chown -R nextjs:nodejs /app
USER nextjs

EXPOSE 3000

CMD ["npm", "start"]
