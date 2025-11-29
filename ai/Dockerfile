FROM python:3.14-trixie

WORKDIR /app/ai

COPY requirements.txt ./

RUN pip install -r requirements.txt

COPY . .

EXPOSE 8000

CMD [ "fastapi", "dev", "main.py" ]