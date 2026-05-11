import grpc.aio
import asyncio
from concurrent import futures
import generate_pb2
import generate_pb2_grpc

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
        prov_name = request.settings.provider.providerName.lower()
        handler = self.handlers.get(prov_name)

        #if the user chooses a custom provider
        if not handler and request.settings.provider.apiURL:
            from providers.generic import GenericProvider
            handler = GenericProvider()

        if handler:
            messages = []

            system_content = ""
            if request.settings.provider.customPrompt:
                system_content += f" {request.settings.provider.customPrompt}"
            messages.append({
                "role":"system",
                "content": system_content
            })

            #convo history ↓
            
            #if hasattr(request, 'history'):
                
            messages.append({
                "role": "user", 
                "content": request.content
            })

            try:
                response_text = await handler.generate(messages, request.settings)
                return generate_pb2.ReplyRequest(content=response_text)
            except Exception as e:
                print(f"Error: {e}")
                return generate_pb2.ReplyRequest(content=f"Error processing request: {str(e)}")
            
        return generate_pb2.ReplyRequest(content="Error: Unknown Provider")

async def serve():
    # setup
    server = grpc.aio.server()
    #server = grpc.server(futures.ThreadPoolExecutor(max_workers=8)) #maybe to change later to async version
    generate_pb2_grpc.add_ResponseServicer_to_server(Generate(), server)
    server.add_insecure_port('[::]:50051')

    # starting server
    # also create a logs or use a module :logging: for logs 
    print(f"[ OK ] - Server Started at ::50051")

    await server.start()
    await server.wait_for_termination()
  

if __name__ == "__main__":
    asyncio.run(serve())