# Stanislav Mosin
# Build the server.
# 10.02.2026

echo -e "Building...\n\n\n"
docker build --tag "server" .

echo -e "Running...\n\n\n"
docker run --detach "server"