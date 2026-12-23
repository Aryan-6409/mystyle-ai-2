from gradio_client import Client, handle_file
from backend.config import HF_TOKEN, HF_SPACE


def generate_tryon(person_image, garment_image, description="upper body"):
    if not HF_SPACE:
        raise ValueError("Hugging Face Space is not configured.")

    client_options = {}

    if HF_TOKEN:
        client_options["hf_token"] = HF_TOKEN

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

    return result
