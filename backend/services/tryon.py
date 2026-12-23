
import os
from gradio_client import Client, handle_file
from backend.config import HF_TOKEN, HF_SPACE


def generate_tryon(person_image, garment_image, description="upper body"):
    client_options = {}

    if HF_TOKEN:
        client_options["token"] = HF_TOKEN

    client = Client(HF_SPACE, **client_options)

    result = client.predict(
        dict={
            "background": handle_file(person_image),
            "layers": [],
            "composite": None
        },
        garm_img=handle_file(garment_image),
        garment_des=description,
        is_checked=True,
        is_checked_crop=False,
        denoise_steps=30,
        seed=42,
        api_name="/tryon"
    )

    if isinstance(result, (tuple, list)):
        result = result[0]

    if isinstance(result, dict):
        result = result.get("path") or result.get("url")

    if not result:
        raise ValueError("Hugging Face returned no generated image.")

    if not isinstance(result, str):
        raise ValueError("Unexpected image result from Hugging Face.")

    if result.startswith("http://") or result.startswith("https://"):
        import requests
        response = requests.get(result, timeout=120)
        response.raise_for_status()

        output_path = os.path.join(
            os.path.dirname(person_image),
            "result.png"
        )

        with open(output_path, "wb") as file:
            file.write(response.content)

        return output_path

    if not os.path.isfile(result):
        raise ValueError(
            f"Generated image path does not exist: {result}"
        )

    return result
