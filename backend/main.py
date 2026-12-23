import os
import tempfile

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from backend.services.image_service import validate_image
from backend.services.tryon import generate_tryon

app = FastAPI(
    title="MyStyle AI Backend",
    description="AI Fashion and Virtual Try-On API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://aryan-6409.github.io"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {
        "app": "MyStyle AI Backend",
        "status": "running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/tryon")
async def tryon(
    person_image: UploadFile = File(...),
    garment_image: UploadFile = File(...),
    description: str = Form("upper body")
):
    person_data = await person_image.read()
    garment_data = await garment_image.read()

    try:
        validate_image(person_data)
        validate_image(garment_data)

        with tempfile.TemporaryDirectory() as temp_dir:
            person_path = os.path.join(temp_dir, "person.jpg")
            garment_path = os.path.join(temp_dir, "garment.jpg")

            with open(person_path, "wb") as file:
                file.write(person_data)

            with open(garment_path, "wb") as file:
                file.write(garment_data)

            result_path = generate_tryon(
                person_path,
                garment_path,
                description
            )

            if not isinstance(result_path, str):
                raise ValueError("AI returned an invalid image result.")

            if not os.path.isfile(result_path):
                raise ValueError("Generated image could not be found.")

            output_path = os.path.join(temp_dir, "result.png")
            from PIL import Image

            with Image.open(result_path) as image:
                image.convert("RGB").save(output_path, format="PNG")

            return FileResponse(
                output_path,
                media_type="image/png",
                filename="mystyle-ai-result.png"
            )

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        import logging
        logging.exception("AI TRY-ON ERROR")

        raise HTTPException(
            status_code=502,
            detail="AI try-on service failed. Please check Render logs."
        )
