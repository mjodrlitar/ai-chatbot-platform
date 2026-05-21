FROM node:latest

WORKDIR /app/client
# Объявляем аргументы сборки
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_BASE_URL

# Переводим их в ENV, чтобы Next.js их увидел при сборке
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL

COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 3000

# Пока билда в продакт не будет.
CMD [ "npm", "run", "dev" ] 