FROM node:24-alpine

ARG VITE_APP_TITLE
ENV VITE_APP_TITLE=$VITE_APP_TITLE

WORKDIR /app

COPY package*.json ./
COPY .env ./
COPY . .

RUN npm ci
RUN npm run build

EXPOSE 8080

CMD ["npm", "run", "preview", "--", "--port", "8080"]