from fastapi import FastAPI

app = FastAPI(title="ai_module")

@app.get("/")
def main_link():
    return "<h1>hello world</h1>"