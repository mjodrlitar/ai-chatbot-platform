FROM golang:latest

WORKDIR /app/server

COPY go.mod go.sum ./
COPY ../.env.example ./

RUN go mod download

COPY . .

EXPOSE 8080

# Пока для разработки
CMD [ "go", "run", "." ]
