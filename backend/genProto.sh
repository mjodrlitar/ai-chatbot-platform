# in cases when protobuf changed

protoc --proto_path=../protos/ generate.proto --go_out=./backend/middleware --go-grpc_out=./backend/middleware