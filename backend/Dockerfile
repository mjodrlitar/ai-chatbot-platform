FROM golang:latest

WORKDIR /app/server

COPY backend/go.mod backend/go.sum ./
COPY .env.example ./

RUN go mod download

COPY backend/ .

EXPOSE 8088

# Пока для разработки
CMD [ "go", "run", "." ]
