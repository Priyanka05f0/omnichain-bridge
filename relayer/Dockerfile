# Use official Node image
FROM node:18

# Create app directory
WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of relayer code
COPY . .

# Start relayer
CMD ["node", "index.js"]