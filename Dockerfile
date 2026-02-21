FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["npx", "hardhat", "node", "--hostname", "0.0.0.0", "--port", "8545"]