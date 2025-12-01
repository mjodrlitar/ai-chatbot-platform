import grpc
from concurrent import futures
import generate_pb2
import generate_pb2_grpc
from utils.colors import termColors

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
    print(f"[  {termColors.OKGREEN}OK{termColors.ENDC}  ] - Server Started at {termColors.OKBLUE}::50051{termColors.ENDC}")
    try:
        server.start()
        server.wait_for_termination()
    except KeyboardInterrupt:
        # handle ctrl+c
        print(f"[ {termColors.FAIL}FAIL{termColors.ENDC} ] - Server Stopped ({termColors.WARNING}KeyboardInterrupt{termColors.ENDC})")

if __name__ == "__main__":
    serve()