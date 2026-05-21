import grpc.aio
import asyncio
from concurrent import futures
import generate_pb2
import generate_pb2_grpc

#imporing provider logics
#from providers.anthropic import AnthropicProvider
from providers.chutes import ChutesProvider
from providers.ollama_cloud import OllamaCloudProvider
from providers.ollama import OllamaProvider
#from providers.googleaistudio import GoogleAiStudioProvider
#from providers.openai import OpenAIProvider
#from providers.openrouter import OpenRouterProvider

from legacy.templates import Templates
from legacy.collector import PromptTools

class Generate(generate_pb2_grpc.ResponseServicer):
    def __init__(self):
        self.handlers = {
            #"anthropic": AnthropicProvider(),
            "chutes": ChutesProvider(),
            "ollama_cloud": OllamaCloudProvider(),
            "ollama": OllamaProvider()
            #"google": GoogleAiStudioProvider(),
            #"openai": OpenAIProvider(),
            #"openrouter": OpenRouterProvider()
        }

    async def Generate(self, request, context):
        prov_name = request.settings.provider.providerName.lower()
        handler = self.handlers.get(prov_name)

        #if the user chooses a custom provider
        if not handler and request.settings.provider.apiURL:
            from providers.generic import GenericProvider
            handler = GenericProvider()

        if handler:
            messages = []

            bot_data = request.chatbotData
            pers_data = request.personaData

            char_name = bot_data.name
            char_desc = bot_data.description
            char_scenario = bot_data.scenario
            persona_name = pers_data.name
            persona_desc = pers_data.description

            compiled_system_prompt = PromptTools.collect_prompt(
                system_prompt=Templates.SYSTEM_PROMPT,
                character_name=char_name,
                character_description=char_desc,
                character_scenario=char_scenario,
                persona_name=persona_name,
                persona_description=persona_desc
            )

            system_content = compiled_system_prompt.strip()

            if request.settings.provider.customPrompt:
                system_content += f"\n\nAdditional Instructions:\n{request.settings.provider.customPrompt.strip()}"
            messages.append({
                "role":"system",
                "content": system_content
            })

            if request.context:
                for msg in request.context:
                    messages.append({
                        "role": msg.role if msg.role else "user",
                        "content": msg.content
                    })
            """"
            messages.append({
                "role": "user",
                "content": request.context # ???
            })
            """

            try:
                response_text = await handler.generate(messages, request.settings)
                return generate_pb2.ReplyRequest(
                    content=response_text.get("content", ""),
                    role= response_text.get("role", "assistant"),
                    outputTokens= response_text.get("output_tokens", 0) 
                )
            except Exception as e:
                print(f"Error: {e}")
                return generate_pb2.ReplyRequest(content=f"Error processing request: {str(e)}")
            
        return generate_pb2.ReplyRequest(content="Error: Unknown Provider")

async def serve():
    server = grpc.aio.server(futures.ThreadPoolExecutor(max_workers=10))
    servicer = Generate()
    generate_pb2_grpc.add_ResponseServicer_to_server(servicer, server)
    server.add_insecure_port('[::]:50051')

    print(f"[ OK ] - Server Started at ::50051")

    await server.start()

    try:
        await server.wait_for_termination()
    finally:
        print("\n[ SHUTDOWN ] - terminating persistent client sessions...")
        for handler in servicer.handlers.values():
            if hasattr(handler, 'close'):
                await handler.close()
        await server.stop(0)
  

if __name__ == "__main__":
    asyncio.run(serve())
