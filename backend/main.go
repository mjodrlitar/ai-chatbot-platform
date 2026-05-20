package main

import (
	"context"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"server/db"
	"server/graph"
	"server/middleware"
	"server/middleware/aiGRPC"
	"strings"

	"syscall"
	"time"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/handler/extension"
	"github.com/99designs/gqlgen/graphql/handler/lru"
	"github.com/99designs/gqlgen/graphql/handler/transport"
	"github.com/99designs/gqlgen/graphql/playground"
	"github.com/joho/godotenv"
	"github.com/vektah/gqlparser/v2/ast"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
)

// withCORS allows browser apps on another origin to call POST /query (Authorization header).
// Set CORS_ALLOW_ORIGIN to a single origin (e.g. http://localhost:3000) when using cookies;
// leave unset for * (no credentials).
func withCORS(next http.Handler) http.Handler {
	origin := strings.TrimSpace(os.Getenv("CORS_ALLOW_ORIGIN"))
	if origin == "" {
		origin = "*"
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", origin)
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		if origin != "*" {
			w.Header().Set("Access-Control-Allow-Credentials", "true")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	// Load both; missing files are ignored. Later keys do not override existing env (godotenv.Load).
	_ = godotenv.Load(".env")
	_ = godotenv.Load(".env.example")

	graphQLPort := strings.TrimSpace(os.Getenv("GRAPHQL_PORT"))
	if graphQLPort == "" {
		graphQLPort = "8088"
	}
	DB := db.Init()
	conn, err := grpc.NewClient(os.Getenv("GRPC_URL"), grpc.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		// Max, think about what to do if grpc is broken
		slog.Error(fmt.Sprintf("AI cannot be accessed due no connection via gRPC: %s", err.Error()))
	}
	defer conn.Close()
	grpcClient := aiGRPC.NewResponseClient(conn)

	cfg := graph.Config{
		Resolvers:  &graph.Resolver{DB: DB, AIClient: grpcClient},
		Directives: graph.NewDirectiveRoot(DB),
	}
	srv := handler.New(graph.NewExecutableSchema(cfg))

	srv.AddTransport(transport.Options{})
	srv.AddTransport(transport.GET{})
	srv.AddTransport(transport.POST{})
	// Required for graphql.Upload (multipart/form-data from the browser).
	srv.AddTransport(transport.MultipartForm{
		MaxUploadSize: 10 << 20, // 10 MiB
		MaxMemory:     32 << 20,
	})

	srv.SetQueryCache(lru.New[*ast.QueryDocument](1000))

	srv.Use(extension.Introspection{})
	srv.Use(extension.AutomaticPersistedQuery{
		Cache: lru.New[string](100),
	})

	http.Handle("/", playground.Handler("GraphQL playground", "/query"))
	http.Handle("/query", withCORS(middleware.GraphQLAuthMiddleware(srv)))
	http.Handle(graph.AvatarsStaticURLPrefix(), http.StripPrefix(
		graph.AvatarsStaticURLPrefix(),
		http.FileServer(http.Dir(graph.AvatarsStaticDir())),
	))

	server := &http.Server{
		Addr:         ":" + graphQLPort,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 30 * time.Second,
		IdleTimeout:  120 * time.Second,
	}

	// grpc client
	// grpcClient := aiGRPC.NewResponseClient(conn)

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
	// grpcCtx, grpcCancel := context.WithTimeout(context.Background(), 3*time.Minute)
	// defer grpcCancel()

	generalCtx, stopServer := context.WithTimeout(context.Background(), 15*time.Second)
	defer stopServer()

	if err := server.Shutdown(generalCtx); err != nil {
		slog.Error(fmt.Sprintf("Error gracufully shutting down an HTTP server: %s", err.Error()))
		os.Exit(1)
	}
	if sqlDB, err := DB.DB(); err == nil {
		if err := sqlDB.Close(); err != nil {
			slog.Error(fmt.Sprintf("Error closing database: %s", err.Error()))
		}
	} else {
		slog.Error(fmt.Sprintf("Error getting sql DB handle: %s", err.Error()))
	}
	slog.Info("An HTTP server has been gracefully shutted down")
}
