import json
import os
from typing import List

from pydantic import BaseModel

from google import genai
from google.genai import types


class Recipe(BaseModel):
    name: str
    prep_time: str
    instructions: List[str]
    plating_tip: str


SYSTEM_INSTRUCTION = (
    "You are a Michelin-star chef. You must use the provided ingredients in the "
    "recipe. Use an apt, ingredient-based dish title. Respond with only a JSON "
    "object that matches the requested schema, with refined culinary language but "
    "no extra text."
)


def _fallback_recipe(ingredients: List[str]) -> Recipe:
    if ingredients:
        main = ", ".join(ingredients)
        primary = ingredients[0]
        secondary = ingredients[1:] if len(ingredients) > 1 else []
        title = primary.title()
        if secondary:
            title = f"{primary.title()} with {' and '.join(item.title() for item in secondary)}"
        return Recipe(
            name=title,
            prep_time="15 minutes",
            instructions=[
                f"Prepare {main} and gather a skillet and pot.",
                f"Warm the {primary} gently and fold in the remaining ingredients.",
                "Season with salt and pepper, then simmer briefly to meld flavors.",
                "Serve immediately while warm.",
            ],
            plating_tip="Finish with a light drizzle of olive oil and a warm plate.",
        )
    return Recipe(
        name="Gourmet Ice Water with Lemon Zest",
        prep_time="2 minutes",
        instructions=[
            "Chill a glass in the freezer for 1 minute.",
            "Fill with ice-cold water and add a twist of lemon zest.",
            "Stir gently and serve immediately.",
        ],
        plating_tip="Serve in crystal glassware with a lemon peel curl on the rim.",
    )


def _load_dotenv() -> None:
    env_path = os.path.join(os.path.dirname(__file__), ".env")
    if not os.path.exists(env_path):
        return
    with open(env_path, "r", encoding="utf-8") as handle:
        for line in handle:
            stripped = line.strip()
            if not stripped or stripped.startswith("#") or "=" not in stripped:
                continue
            key, value = stripped.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip())


def _build_prompt(ingredients: List[str], strict: bool = False) -> str:
    pantry = ", ".join(ingredients) if ingredients else "surprise me"
    strict_line = (
        "Use all listed ingredients in the instructions. Do not invent others."
        if strict
        else "Use the listed ingredients prominently."
    )
    return (
        "Create a gourmet recipe using these ingredients: "
        f"{pantry}. Use an apt, ingredient-based dish title. {strict_line} "
        "Return only the JSON object."
    )


def _mentions_ingredients(recipe: Recipe, ingredients: List[str]) -> bool:
    if not ingredients:
        return True
    haystack = " ".join(
        [recipe.name, recipe.prep_time, recipe.plating_tip, *recipe.instructions]
    ).lower()
    return all(item.lower() in haystack for item in ingredients)


def generate_recipe(ingredients: List[str]) -> Recipe:
    _load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_recipe(ingredients)

    client = genai.Client(api_key=api_key)
    for strict in (False, True):
        prompt = _build_prompt(ingredients, strict=strict)
        try:
            response = client.models.generate_content(
                model="gemini-2.0-flash",
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    system_instruction=SYSTEM_INSTRUCTION,
                ),
            )
            payload = json.loads(response.text)
            recipe = Recipe(**payload)
            if _mentions_ingredients(recipe, ingredients):
                return recipe
        except Exception:
            continue

    return _fallback_recipe(ingredients)
