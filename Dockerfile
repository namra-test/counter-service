FROM node:22-alpine

WORKDIR /app

COPY package.json .
COPY pnpm-lock.yaml .

RUN pmpn install

COPY . .

EXPOSE 3000

CMD [ "pnpm", "start" ]