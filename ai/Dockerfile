FROM python:3.14-trixie

WORKDIR /app/ai

COPY requirements.txt ./

RUN pip install -r requirements.txt

COPY . .

EXPOSE 8000

# Временно - требуется Unicorn (uv) и Fastapi/gRPC
CMD [ "fastapi", "dev", "main.py" ]