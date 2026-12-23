from io import BytesIO
from PIL import Image, UnidentifiedImageError


MAX_IMAGE_SIZE = 10 * 1024 * 1024

ALLOWED_FORMATS = {"JPEG", "PNG", "WEBP"}


def validate_image(image_data: bytes):
    if not image_data:
        raise ValueError("Please upload an image.")

    if len(image_data) > MAX_IMAGE_SIZE:
        raise ValueError("Image must be smaller than 10 MB.")

    try:
        image = Image.open(BytesIO(image_data))
        image.verify()

        image = Image.open(BytesIO(image_data))

        if image.format not in ALLOWED_FORMATS:
            raise ValueError("Only JPG, PNG, and WEBP images are allowed.")

        if image.width < 100 or image.height < 100:
            raise ValueError("Image dimensions are too small.")

        return True

    except UnidentifiedImageError:
        raise ValueError("The uploaded file is not a valid image.")
