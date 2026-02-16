package main

import (
	"context"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"os/signal"

	"syscall"
	"time"

	"github.com/joho/godotenv"
)

func main() {
	// DEBUG
	godotenv.Load("../.env.example")

	// if db, err := db.Connection(); err != nil {
	// 	slog.Error(fmt.Sprint("Error starting DB: %s", err.Error()))
	// 	os.Exit(1)
	// }

	server := &http.Server{
		Addr:        string(os.Getenv("SERVER_ADDR")),
		ReadTimeout: 5 * time.Second,
		IdleTimeout: 60 * time.Second,
	}

	go func() {
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			slog.Error(fmt.Sprintf("Error starting an HTTP server: %s", err.Error()))
			os.Exit(1)
		}
	}()

	slog.Info(fmt.Sprint("Successfully startd an HTTP server at ", server.Addr))

	signalCtx, signalStop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer signalStop()

	<-signalCtx.Done()

	generalCtx, stopServer := context.WithTimeout(context.Background(), 15*time.Second)
	defer stopServer()

	if err := server.Shutdown(generalCtx); err != nil {
		slog.Error("Error gracufully shutting down an HTTP server")
		os.Exit(1)
	}
	slog.Info("An HTTP server has been gracefully shutted down")
}
