import grpc
from concurrent import futures
import generate_pb2
import generate_pb2_grpc
from utils.colors import termColors

#imporing provider logics
from providers.anthropic import AnthropicProvider
from providers.chutes import ChutesProvider
from providers.googleaistudio import GoogleAiStudioProvider
from providers.openai import OpenAIProvider
from providers.openrouter import OpenRouterProvider


class Generate(generate_pb2_grpc.ResponseServicer):
    def __init__(self):
        self.handlers = {
            "anthropic": AnthropicProvider(),
            "chutes": ChutesProvider(),
            "google": GoogleAiStudioProvider(),
            "openai": OpenAIProvider(),
            "openrouter": OpenRouterProvider()
        }

    async def GenerateRequest(self, request, context):
        # here will be your code
        # eg router to providers, logs...

        prov_name = request.settings.provider.providerName.lower()
        handler = self.handlers.get(prov_name)

        #if the user chooses a custom provider
        if not handler and request.settings.provider.apiURL:
            from providers.generic import GenericProvider
            handler = GenericProvider()

        #if handler: ...

        return generate_pb2.ReplyRequest(content = "")

def serve():
    # setup
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=8)) #maybe to change later to async version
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