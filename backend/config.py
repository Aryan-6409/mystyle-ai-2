import os
from dotenv import load_dotenv

load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN", "")
HF_SPACE = os.getenv(
    "HF_SPACE",
    "yisol/IDM-VTON"
)

APP_NAME = "MyStyle AI"
