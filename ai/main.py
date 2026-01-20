import grpc
from concurrent import futures
import generate_pb2
import generate_pb2_grpc

class Generate(generate_pb2_grpc.ResponseServicer):
    async def GenerateRequest(self, request, context):
        # here will be your code
        # eg router to providers, logs...
        return generate_pb2.ReplyRequest("")

def serve():
    # setup
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=8))
    generate_pb2_grpc.add_ResponseServicer_to_server(Generate(), server)
    server.add_insecure_port('[::]:50051')

    # starting server
    # also create a logs or use a module :logging: for logs 
    print("[  OK  ] - Server Started at ::50051")
    try:
        server.start()
        server.wait_for_termination()
    except KeyboardInterrupt:
        # handle ctrl+c
        print("[ FAIL ] - Server Stopped (KeyboardInterrupt)")

if __name__ == "__main__":
    serve()