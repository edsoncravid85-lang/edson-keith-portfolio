import base64
import os

def get_base64(path):
    if not os.path.exists(path): return ""
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode('utf-8')

hero_b64 = get_base64("public/edson-hero.png")
logo_b64 = get_base64("public/logo.png")

with open("scratch/assets_b64.txt", "w") as f:
    f.write(f"HERO_B64={hero_b64}\n")
    f.write(f"LOGO_B64={logo_b64}\n")
