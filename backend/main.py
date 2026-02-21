from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from generator import Recipe, generate_recipe


class IngredientsRequest(BaseModel):
    ingredients: list[str]


app = FastAPI(title="Gourmet Empty Fridge")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check() -> dict:
    return {"status": "ok"}


@app.post("/generate", response_model=Recipe)
def generate(request: IngredientsRequest) -> Recipe:
    cleaned = [item.strip() for item in request.ingredients if item.strip()]
    if not cleaned:
        raise HTTPException(status_code=400, detail="Provide at least 1 ingredient.")
    return generate_recipe(cleaned)
