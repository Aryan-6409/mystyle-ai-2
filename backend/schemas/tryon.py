from pydantic import BaseModel, Field


class TryOnOptions(BaseModel):
    garment_description: str = Field(
        default="upper body",
        max_length=100
    )

    denoise_steps: int = Field(
        default=30,
        ge=10,
        le=50
    )

    seed: int = Field(
        default=42,
        ge=0
    )
