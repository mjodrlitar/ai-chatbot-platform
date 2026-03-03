package main

import (
	"context"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"server/db"
	"server/middleware/aiGRPC"

	"syscall"
	"time"

	"github.com/joho/godotenv"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
)

func main() {
	// DEBUG
	godotenv.Load(".env.example")

	db, err := db.Connection()
	if err != nil {
		slog.Error(fmt.Sprint(err.Error()))
		os.Exit(1)
	}

	// to make db proper closure afterwards
	postgres, err := db.DB()
	if err != nil {
		slog.Error(err.Error())
	}

	server := &http.Server{
		Addr:        string(os.Getenv("SERVER_ADDR")),
		ReadTimeout: 5 * time.Second,
		IdleTimeout: 60 * time.Second,
	}

	conn, err := grpc.NewClient(os.Getenv("GRPC_URL"), grpc.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		// Max, think about what to do if grpc is broken
		slog.Error(fmt.Sprintf("AI cannot be accessed due no connection via gRPC: %s", err.Error()))
	}
	defer conn.Close()

	// grpc client
	grpcClient := aiGRPC.NewResponseClient(conn)

	go func() {
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			slog.Error(fmt.Sprintf("Error starting an HTTP server: %s", err.Error()))
			return
		}
	}()

	slog.Info(fmt.Sprint("Successfully started an HTTP server at ", server.Addr))

	signalCtx, signalStop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer signalStop()

	<-signalCtx.Done()
	slog.Info("Captured shutdown signal")
	// Настя подметила, что начали появляться частые проблемы с провайдерами, поэтому такой таймаут
	// дальнейший контекст используется при генерации из middleware
	grpcCtx, grpcCancel := context.WithTimeout(context.Background(), 3*time.Minute)
	defer grpcCancel()

	generalCtx, stopServer := context.WithTimeout(context.Background(), 15*time.Second)
	defer stopServer()

	postgres.Close()
	if err := server.Shutdown(generalCtx); err != nil {
		slog.Error(fmt.Sprintf("Error gracufully shutting down an HTTP server: %s", err.Error()))
		os.Exit(1)
	}
	slog.Info("An HTTP server has been gracefully shutted down")
}
