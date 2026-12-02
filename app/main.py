from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {
        "message": "Counter Service"
    }

@app.get("/health")
def health():
    return {
        "status": "UP"
    }