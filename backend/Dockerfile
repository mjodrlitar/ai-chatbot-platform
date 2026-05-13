FROM golang:latest

WORKDIR /app/server

COPY go.mod go.sum ./

RUN go mod download

COPY . .

EXPOSE 8088

# Пока для разработки
CMD [ "go", "run", "." ]
