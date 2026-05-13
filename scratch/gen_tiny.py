import os
import base64

# Use a very low resolution or just skip the big assets for a test to see if it deploys
# Actually, let's try to just get the LOGO and a tiny placeholder for HERO

def get_b64(path):
    if not os.path.exists(path): return ""
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode("utf-8")

logo_b64 = get_b64("public/logo.png")
# We'll use a very small placeholder for hero to keep the file size down for now
hero_b64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" # 1x1 transparent

with open("scratch/assets_tiny.txt", "w") as f:
    f.write(f"LOGO_B64={logo_b64}\n")
    f.write(f"HERO_B64={hero_b64}\n")
