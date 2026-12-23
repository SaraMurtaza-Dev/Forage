from typing import List, Optional
from pydantic import BaseModel, Field


class Ingredient(BaseModel):
    name: str = Field(..., description="Name of the ingredient")
    quantity: str = Field(..., description="Quantity of the ingredient (e.g., '2 lbs', '3 units')")
    category: str = Field(..., description="Category like Meat, Dairy, Vegetables")
    expires_in_days: int = Field(..., description="Number of days until expiration")


class FridgeInventory(BaseModel):
    items: List[Ingredient]


class RecipeRequest(BaseModel):
    inventory: List[Ingredient]
    preferences: Optional[str] = "None"


class RecipeResponse(BaseModel):
    title: str
    ingredients_used: List[str]
    instructions: List[str]
    time_estimate: str
    difficulty: str
    why_this_recipe: str = Field(..., description="Explanation of why this uses expiring items well")
