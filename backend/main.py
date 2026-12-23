from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="MyStyle AI Backend",
    description="AI Fashion and Virtual Try-On API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://aryan-6409.github.io"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {
        "app": "MyStyle AI",
        "status": "running"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
