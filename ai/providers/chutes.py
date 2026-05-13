import aiohttp
import asyncio
import json

from utils.exceptions import (
    ProviderError,
    ProviderAuthError,
    ProviderNetworkError
)

class ChutesProvider:
    def __init__(self):
        self.session = aiohttp.ClientSession(
            timeout=aiohttp.ClientTimeout(total=180)
        )

    async def close(self):
        if self.session and not self.session.closed:
            await self.session.close()

    async def generate(self, messages: list, settings):
        provider = settings.provider

        if not provider.APIKey:
            raise ProviderAuthError("Chutes API key not found")
        
        url = provider.APIURL or "https://llm.chutes.ai/v1/chat/completions"

        headers = {
                "Content-Type": "application/json",
                # REDACTED
                "Authorization": f"Bearer {provider.APIKey}"
            }
        
        temp = settings.generationSettings.temperature
        if temp <= 0:
                temp = 0.7

        max_tokens = settings.generationSettings.tokenMaximum
        if max_tokens <= 0:
            max_tokens = 10128

        payload = {
            "model": provider.modelName,
            "messages": messages,
            "stream": False,
            "temperature": temp,
            "max_tokens": max_tokens
        }

        try:
            async with self.session.post(url, headers=headers, json=payload) as resp:
                if resp.status == 401:
                    raise ProviderAuthError("Invalid API key")
                
                if resp.status == 429:
                    raise ProviderError("Provider returned 429: Rate limit exceeded")
                
                if resp.status != 200:
                    error_text = await resp.text()
                    raise ProviderError(
                        f"Provider returned {resp.status}: {error_text}"
                    )
                
                data = await resp.json()

                if 'choices' in data and len(data['choices']) > 0:
                    usage = data.get('usage', {})
                    completion_tokens = usage.get('completion_tokens', 0)
                    
                    return {
                        "content": data['choices'][0]['message']['content'],
                        "role": "assistant",
                        "output_tokens": completion_tokens
                    }
                else: return {
                        "content": "Provider returned empty response",
                        "role": "assistant",
                        "output_tokens": 0
                    }
                        
        except asyncio.TimeoutError:
            raise ProviderNetworkError("Request timed out")

        except aiohttp.ClientError as e:
            raise ProviderNetworkError(str(e))

       
        

       
