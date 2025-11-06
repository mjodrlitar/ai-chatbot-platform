FROM node:latest

WORKDIR /app/client

COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 3000

# Пока билда в продакт не будет.
CMD [ "npm", "run", "dev" ] 

