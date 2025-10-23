from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="Ai The Cat API")

class SayRequest(BaseModel):
    text: str

@app.get("/health")
def health():
    return {"status": "ok", "cat": "AiCat"}

@app.post("/say")
def say(req: SayRequest):
    return {"reply": f"AiCat received: '{req.text}' and is purring intelligently."}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
