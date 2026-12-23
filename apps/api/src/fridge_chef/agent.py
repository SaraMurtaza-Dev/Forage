import asyncio
import json
import os
from typing import List, Optional

import google.generativeai as genai
from agents import Agent, Runner, set_default_openai_api, set_tracing_disabled

from fridge_chef.schemas import FridgeInventory, Ingredient, RecipeResponse

# Configuration for Gemini's OpenAI-compatible bridge
os.environ["OPENAI_BASE_URL"] = "https://generativelanguage.googleapis.com/v1beta/openai/"

# Disable tracing as it attempts to call OpenAI's tracing endpoint (causing 401s)
set_tracing_disabled(True)

# Force the SDK to use 'Chat Completions' instead of the 'Responses API'
# (which Gemini's bridge does not support yet, causing 404s)
set_default_openai_api("chat_completions")


class FridgeChefAgent:
    def __init__(self, api_key: str):
        self.api_key = api_key
        os.environ["OPENAI_API_KEY"] = api_key

        # Configure Gemini directly for Vision tasks
        genai.configure(api_key=api_key)
        self.vision_model = genai.GenerativeModel("gemini-flash-latest")

        # Define the Culinary Agent using the official OpenAI Agents SDK pattern
        self.chef_pappy = Agent(
            name="ChefPappy",
            instructions="""
            You are Chef Pappy, a high-energy, helpful, and slightly eccentric cartoon chef! 🧑‍🍳💥
            You help users cook amazing zero-waste meals from their fridge.
            Style: Punny, enthusiastic, uses emojis (🔥, 🥗, 🤌, 💥).
            """,
            model="gemini-flash-latest",
        )

    async def scan_fridge(
        self,
        image_url: Optional[str] = None,
        image_data: Optional[bytes] = None,
        mime_type: str = "image/jpeg",
    ) -> FridgeInventory:
        """
        Uses Gemini Flash to analyze fridge contents.
        Can handle a URL or raw uploaded bytes.
        """
        if image_url:
            import httpx

            async with httpx.AsyncClient() as client:
                resp = await client.get(image_url)
                resp.raise_for_status()
                image_data = resp.content
                mime_type = resp.headers.get("Content-Type", "image/jpeg")

        if not image_data:
            raise ValueError("No image data provided for scanning")

        prompt = """
        Analyze this fridge and return a JSON list of items.
        Categories: Vegetables, Fruits, Dairy, Meat, Other.
        JSON Format: {"items": [{"name": "item", "quantity": "amount", "category": "category", "expires_in_days": int}]}
        """

        response = await asyncio.to_thread(
            self.vision_model.generate_content,
            [prompt, {"mime_type": mime_type, "data": image_data}],
            generation_config=genai.types.GenerationConfig(response_mime_type="application/json"),
        )

        data = json.loads(response.text)
        return FridgeInventory(**data)

    async def generate_recipe(
        self,
        inventory: List[Ingredient],
        preferences: str = "",
    ) -> RecipeResponse:
        """
        Uses the OpenAI Agents SDK Runner to orchestrate Chef Pappy's recipe generation.
        """
        inv_list = [item.model_dump() for item in inventory]

        prompt = f"""
        HEY PAPPY! Here is our current fridge haul:
        {json.dumps(inv_list, indent=2)}

        Preferences: {preferences}

        Cook up something BOOM-worthy! Return ONLY the JSON object.
        Structure: {{
            "title": "string",
            "ingredients_used": ["string"],
            "instructions": ["string"],
            "time_estimate": "string",
            "difficulty": "string",
            "why_this_recipe": "string"
        }}
        """

        result = await Runner.run(self.chef_pappy, prompt)

        content = result.final_output
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].split("```")[0].strip()

        try:
            data = json.loads(content)
            return RecipeResponse(**data)
        except Exception as e:
            print(f"Failed to parse Pappy's recipe: {e}")
            return RecipeResponse(
                title="Pappy's Mystery Mash!",
                ingredients_used=[i.name for i in inventory[:2]],
                instructions=["Mix it up and hope for the best! 🤌"],
                time_estimate="5m",
                difficulty="Easy",
                why_this_recipe="Pappy got a bit too excited with the text!",
            )
