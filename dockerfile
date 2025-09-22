FROM node:lts

WORKDIR /app

COPY package*.json ./

RUN apt-get update && apt-get install -y \
    && npm install -g ts-node-dev \
    && npm install \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
