import os

def read_file(path):
    if not os.path.exists(path): return ""
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

# Load Base64
hero_b64 = ""
logo_b64 = ""
with open("scratch/assets_b64.txt", "r") as f:
    for line in f:
        if line.startswith("HERO_B64="): hero_b64 = line.strip().split("=", 1)[1]
        if line.startswith("LOGO_B64="): logo_b64 = line.strip().split("=", 1)[1]

html_template = f"""
<!DOCTYPE html>
<html lang="pt-pt">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/png" href="data:image/png;base64,{logo_b64}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Edson Keith | Digital Architect & Creative</title>
  <style>
    @import "https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&display=swap";
    :root {{
      --bg-color: #050505;
      --surface-color: #121212;
      --accent-color: #d4af37;
      --accent-secondary: #c5a028;
      --text-color: #e5e2e1;
      --secondary-text: #99907c;
      --glass-bg: rgba(18, 18, 18, 0.6);
      --glass-border: rgba(212, 175, 55, 0.2);
      --font-heading: 'Noto Serif', serif;
      --font-body: 'Space Grotesk', sans-serif;
      --transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }}
    * {{ box-sizing: border-box; scroll-behavior: smooth; margin: 0; padding: 0; }}
    body {{ background-color: var(--bg-color); color: var(--text-color); font-family: var(--font-body); -webkit-font-smoothing: antialiased; line-height: 1.6; overflow-x: hidden; }}
    h1, h2, h3 {{ font-family: var(--font-heading); color: #fff; font-weight: 700; }}
    span {{ color: var(--accent-color); }}
    .navbar {{ position: fixed; top: 0; width: 100%; padding: 1rem 8%; display: flex; justify-content: space-between; align-items: center; z-index: 1000; background: rgba(5, 5, 5, 0.85); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(212, 175, 55, 0.1); }}
    .logo-img {{ height: 50px; width: auto; mix-blend-mode: screen; filter: brightness(1.2) contrast(1.1); display: block; }}
    .nav-links a {{ margin-left: 3rem; color: var(--text-color); text-decoration: none; font-size: 0.8rem; font-weight: 500; text-transform: uppercase; letter-spacing: 2px; transition: var(--transition); position: relative; }}
    .nav-links a.active {{ color: var(--accent-color); }}
    .cta-nav {{ border: 1px solid var(--accent-color); padding: 0.8rem 1.8rem !important; background: transparent; color: var(--accent-color) !important; font-weight: 700; }}
    .hero {{ min-height: 100vh; display: flex; align-items: center; gap: 8%; padding: 100px 8% 0; }}
    .hero-content h1 {{ font-size: 5rem; line-height: 1.05; margin-bottom: 2rem; letter-spacing: -2px; }}
    .hero-subtitle {{ font-size: 1.3rem; color: var(--secondary-text); margin-bottom: 3rem; max-width: 600px; font-weight: 300; }}
    .hero-btns {{ display: flex; gap: 2rem; }}
    .btn-primary {{ padding: 1.2rem 3rem; background: var(--accent-color); color: #000; text-decoration: none; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); display: inline-block; }}
    .btn-secondary {{ padding: 1.2rem 3rem; background: transparent; color: var(--text-color); text-decoration: none; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); border: 1px solid rgba(255, 255, 255, 0.2); display: inline-block; }}
    .portrait-img {{ width: 100%; max-width: 550px; z-index: 2; display: block; filter: drop-shadow(0 0 30px rgba(212, 175, 55, 0.1)) contrast(1.1) brightness(1.1); mix-blend-mode: screen; mask-image: linear-gradient(to bottom, black 80%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%); }}
    .reveal-item {{ opacity: 0; transform: translateY(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }}
    .reveal-item.in-view {{ opacity: 1; transform: translateY(0); }}
    footer {{ padding: 4rem; text-align: center; color: var(--secondary-text); font-size: 0.7rem; letter-spacing: 2px; border-top: 1px solid rgba(255, 255, 255, 0.05); }}
  </style>
</head>
<body>
  <nav class="navbar">
    <div class="logo">
      <img src="data:image/png;base64,{logo_b64}" alt="Edson Keith Logo" class="logo-img">
    </div>
    <div class="nav-links">
      <a href="#" class="active">Início</a>
      <a href="#">Sobre Mim</a>
      <a href="#">Serviços</a>
      <a href="#">Loja</a>
      <a href="https://wa.me/351926004345" class="cta-nav">WhatsApp</a>
    </div>
  </nav>
  <main>
    <section class="hero">
      <div class="hero-content reveal-item">
        <span class="section-subtitle">Arquitetura Digital & Criatividade</span>
        <h1>Edson <span>Keith</span></h1>
        <p class="hero-subtitle">Elevando marcas ao patamar de luxo através de design futurista e código impecável.</p>
        <div class="hero-btns">
          <a href="#" class="btn-primary">Ver Serviços</a>
          <a href="#" class="btn-secondary">A Minha Jornada</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="data:image/png;base64,{hero_b64}" alt="Edson Keith Portrait" class="portrait-img">
      </div>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 EDSON KEITH — DIGITAL ATELIER. TOTALMENTE LIMPO.</p>
  </footer>
  <script>
    const observer = new IntersectionObserver((entries) => {{
      entries.forEach(entry => {{
        if (entry.isIntersecting) entry.target.classList.add('in-view');
      }});
    }}, {{ threshold: 0.1 }});
    document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));
  </script>
</body>
</html>
"""

ts_code = f'''
import {{ serve }} from "https://deno.land/std@0.168.0/http/server.ts"

const HTML = `{html_template}`;

serve((req) => {{
  return new Response(HTML, {{
    headers: {{ 
      "Content-Type": "text/html; charset=utf-8",
      "Access-Control-Allow-Origin": "*"
    }},
  }})
}})
'''

with open("supabase/functions/portfolio-v3/index.ts", "w", encoding="utf-8") as f:
    f.write(ts_code)
