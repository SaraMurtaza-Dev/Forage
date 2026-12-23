from typing import Optional

from fastapi import Body, FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from fridge_chef.agent import FridgeChefAgent
from fridge_chef.config import settings
from fridge_chef.schemas import FridgeInventory, RecipeRequest, RecipeResponse

app = FastAPI(
    title="Forage API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = FridgeChefAgent(api_key=settings.GEMINI_API_KEY)


@app.get("/")
async def root():
    return {"status": "ok", "message": "Forage API is running!"}


@app.get("/health")
async def health():
    return {"status": "healthy"}


@app.post("/scan", response_model=FridgeInventory)
async def scan_fridge(
    image_url: Optional[str] = Body(None, embed=True),
    file: Optional[UploadFile] = File(None),
):
    """
    Endpoint to scan a fridge image using Gemini Vision.
    Supports either an image_url OR a direct file upload.
    """
    try:
        if file:
            content = await file.read()
            inventory = await agent.scan_fridge(
                image_data=content,
                mime_type=file.content_type or "image/jpeg",
            )
        elif image_url:
            inventory = await agent.scan_fridge(image_url=image_url)
        else:
            raise HTTPException(status_code=400, detail="Must provide either image_url or file")

        return inventory
    except HTTPException:
        raise
    except Exception as e:
        import traceback

        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/generate-recipe", response_model=RecipeResponse)
async def create_recipe(request: RecipeRequest):
    """
    Endpoint to generate a smart recipe using Chef Pappy.
    """
    try:
        recipe = await agent.generate_recipe(request.inventory, request.preferences or "")
        return recipe
    except Exception as e:
        import traceback

        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host=settings.API_HOST, port=settings.API_PORT)
