
Deno.serve(async (req) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/$/, ""); // Remove trailing slash
  
  let html = `
<!DOCTYPE html>
<html lang="pt-pt">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/png" href="https://edson-keith-portfolio-2026-v2.netlify.app/logo.png" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Edson Keith | Digital Architect & Creative</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&display=swap');
    :root {
      --bg-color: #050505;
      --surface-color: #121212;
      --accent-color: #D4AF37;
      --accent-secondary: #C5A028;
      --text-color: #e5e2e1;
      --secondary-text: #99907c;
      --glass-bg: rgba(18, 18, 18, 0.6);
      --glass-border: rgba(212, 175, 55, 0.2);
      --font-heading: 'Noto Serif', serif;
      --font-body: 'Space Grotesk', sans-serif;
      --transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    * { margin: 0; padding: 0; box-sizing: border-box; scroll-behavior: smooth; }
    body { background-color: var(--bg-color); color: var(--text-color); font-family: var(--font-body); line-height: 1.6; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
    h1, h2, h3 { font-family: var(--font-heading); font-weight: 700; color: #fff; }
    span { color: var(--accent-color); }
    .navbar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 8%; position: fixed; width: 100%; top: 0; z-index: 1000; background: rgba(5, 5, 5, 0.85); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(212, 175, 55, 0.1); }
    .logo-img { height: 50px; width: auto; display: block; filter: brightness(1.2) contrast(1.1); mix-blend-mode: screen; transition: var(--transition); }
    .nav-links a { text-decoration: none; color: var(--text-color); margin-left: 3rem; font-weight: 500; text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem; transition: var(--transition); }
    .nav-links a:hover, .nav-links a.active { color: var(--accent-color); }
    .cta-nav { border: 1px solid var(--accent-color); padding: 0.8rem 1.8rem !important; background: transparent; color: var(--accent-color) !important; font-weight: 700; }
    .hero { min-height: 100vh; display: flex; align-items: center; padding: 100px 8% 0; gap: 8%; }
    .hero-content { flex: 1.5; }
    .hero-content h1 { font-size: 5rem; line-height: 1.05; margin-bottom: 2rem; letter-spacing: -2px; }
    .hero-subtitle { font-size: 1.3rem; color: var(--secondary-text); margin-bottom: 3rem; max-width: 600px; font-weight: 300; }
    .hero-btns { display: flex; gap: 2rem; }
    .btn-primary { padding: 1.2rem 3rem; background: var(--accent-color); color: #000; text-decoration: none; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); display: inline-block; }
    .btn-secondary { padding: 1.2rem 3rem; background: transparent; color: var(--text-color); text-decoration: none; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); border: 1px solid rgba(255, 255, 255, 0.2); display: inline-block; }
    .hero-image { flex: 1; }
    .portrait-img { width: 100%; max-width: 550px; z-index: 2; display: block; filter: drop-shadow(0 0 30px rgba(212, 175, 55, 0.1)) contrast(1.1) brightness(1.1); mix-blend-mode: screen; mask-image: linear-gradient(to bottom, black 80%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%); }
    .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 3rem; padding: 8rem 8%; }
    .service-card { background: var(--glass-bg); backdrop-filter: blur(30px); border: 1px solid var(--glass-border); transition: var(--transition); padding: 2.5rem; display: flex; flex-direction: column; }
    .service-card h3 { font-size: 1.5rem; margin-bottom: 1rem; }
    .service-card p { color: var(--secondary-text); margin-bottom: 2rem; font-size: 0.95rem; }
    .btn-text { color: var(--accent-color); text-decoration: none; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem; }
    .reveal-item { opacity: 0; transform: translateY(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
    .reveal-item.in-view { opacity: 1; transform: translateY(0); }
    footer { padding: 4rem; text-align: center; color: var(--secondary-text); font-size: 0.7rem; letter-spacing: 2px; border-top: 1px solid rgba(255, 255, 255, 0.05); }
    @media (max-width: 1024px) { .hero { flex-direction: column; text-align: center; } .hero-content h1 { font-size: 3.5rem; } .nav-links { display: none; } }
  </style>
</head>
<body>
  <nav class="navbar">
    <div class="logo">
      <a href="/"><img src="https://edson-keith-portfolio-2026-v2.netlify.app/logo.png" alt="Logo" class="logo-img"></a>
    </div>
    <div class="nav-links">
      <a href="./" class="active">Início</a>
      <a href="./sobre">Sobre Mim</a>
      <a href="./servicos">Serviços</a>
      <a href="./loja">Loja</a>
      <a href="https://wa.me/351926004345" class="cta-nav">WhatsApp</a>
    </div>
  </nav>
  <main>
    <section class="hero">
      <div class="hero-content reveal-item">
        <span style="color: var(--accent-color); text-transform: uppercase; letter-spacing: 5px; display: block; margin-bottom: 1rem;">Arquitetura Digital</span>
        <h1>Edson <span>Keith</span></h1>
        <p class="hero-subtitle">Elevando marcas ao patamar de luxo através de design futurista e tecnologia de ponta.</p>
        <div class="hero-btns">
          <a href="./servicos" class="btn-primary">Ver Serviços</a>
          <a href="./sobre" class="btn-secondary">A Minha Visão</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="https://edson-keith-portfolio-2026-v2.netlify.app/edson-hero.png" alt="Portrait" class="portrait-img">
      </div>
    </section>
    <section id="servicos" class="services-grid">
      <div class="service-card reveal-item">
        <h3>Social Media</h3>
        <p>Gestão estratégica que transforma seguidores em clientes fiéis. Conteúdo de alto impacto.</p>
        <a href="./servicos" class="btn-text">Saber Mais →</a>
      </div>
      <div class="service-card reveal-item">
        <h3>Programação</h3>
        <p>Aplicações e Websites de alta performance. Código limpo e focado em conversão.</p>
        <a href="./servicos" class="btn-text">Saber Mais →</a>
      </div>
      <div class="service-card reveal-item">
        <h3>Creative Design</h3>
        <p>Identidade visual luxuosa para marcas de elite.</p>
        <a href="./servicos" class="btn-text">Saber Mais →</a>
      </div>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 EDSON KEITH — DIGITAL ATELIER.</p>
  </footer>
  <script>
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in-view');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));
  </script>
</body>
</html>
`;
  
  if (path === "/sobre") {
    html = `
<!DOCTYPE html>
<html lang="pt-pt">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/png" href="https://edson-keith-portfolio-2026-v2.netlify.app/logo.png" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sobre Mim | Edson Keith</title>
  <style>
    /* Inlined common styles */
    @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&display=swap');
    :root {
      --bg-color: #050505; --accent-color: #D4AF37; --text-color: #e5e2e1; --secondary-text: #99907c;
      --glass-bg: rgba(18, 18, 18, 0.6); --glass-border: rgba(212, 175, 55, 0.2);
      --font-heading: 'Noto Serif', serif; --font-body: 'Space Grotesk', sans-serif; --transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background-color: var(--bg-color); color: var(--text-color); font-family: var(--font-body); line-height: 1.6; padding-top: 100px; }
    h1, h2, h3 { font-family: var(--font-heading); color: #fff; }
    span { color: var(--accent-color); }
    .navbar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 8%; position: fixed; width: 100%; top: 0; z-index: 1000; background: rgba(5, 5, 5, 0.85); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(212, 175, 55, 0.1); }
    .logo-img { height: 50px; mix-blend-mode: screen; }
    .nav-links a { text-decoration: none; color: var(--text-color); margin-left: 3rem; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; }
    .glass-card { background: var(--glass-bg); border: 1px solid var(--glass-border); padding: 4rem 8%; max-width: 1000px; margin: 4rem auto; text-align: center; }
    .btn-primary { padding: 1.2rem 3rem; background: var(--accent-color); color: #000; text-decoration: none; font-weight: 700; margin-top: 2rem; display: inline-block; }
    footer { padding: 4rem; text-align: center; color: var(--secondary-text); font-size: 0.7rem; }
  </style>
</head>
<body>
  <nav class="navbar">
    <a href="/"><img src="https://edson-keith-portfolio-2026-v2.netlify.app/logo.png" class="logo-img"></a>
    <div class="nav-links">
      <a href="./">Início</a>
      <a href="./sobre" style="color: var(--accent-color);">Sobre Mim</a>
      <a href="./servicos">Serviços</a>
      <a href="./loja">Loja</a>
    </div>
  </nav>
  <main class="glass-card">
    <span style="color: var(--accent-color); letter-spacing: 5px; text-transform: uppercase;">A Minha Jornada</span>
    <h2 style="font-size: 3rem; margin: 1rem 0 3rem;">A Origem do <span>Mestre</span></h2>
    <p style="font-size: 1.2rem; margin-bottom: 2rem;">Tudo começou em São Tomé e Príncipe. Hoje, em Portugal, transformo visões em ecossistemas digitais de elite.</p>
    <p style="color: var(--secondary-text);">Estrategista criativo com foco em exclusividade e perfeição visual.</p>
    <a href="https://wa.me/351926004345" class="btn-primary">Bora Conversar?</a>
  </main>
  <footer><p>&copy; 2026 EDSON KEITH</p></footer>
</body>
</html>
`;
  } else if (path === "/servicos") {
    // Simplified services for now
    html = `
<!DOCTYPE html>
<html lang="pt-pt">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/png" href="https://edson-keith-portfolio-2026-v2.netlify.app/logo.png" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Edson Keith | Digital Architect & Creative</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&display=swap');
    :root {
      --bg-color: #050505;
      --surface-color: #121212;
      --accent-color: #D4AF37;
      --accent-secondary: #C5A028;
      --text-color: #e5e2e1;
      --secondary-text: #99907c;
      --glass-bg: rgba(18, 18, 18, 0.6);
      --glass-border: rgba(212, 175, 55, 0.2);
      --font-heading: 'Noto Serif', serif;
      --font-body: 'Space Grotesk', sans-serif;
      --transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    * { margin: 0; padding: 0; box-sizing: border-box; scroll-behavior: smooth; }
    body { background-color: var(--bg-color); color: var(--text-color); font-family: var(--font-body); line-height: 1.6; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
    h1, h2, h3 { font-family: var(--font-heading); font-weight: 700; color: #fff; }
    span { color: var(--accent-color); }
    .navbar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 8%; position: fixed; width: 100%; top: 0; z-index: 1000; background: rgba(5, 5, 5, 0.85); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(212, 175, 55, 0.1); }
    .logo-img { height: 50px; width: auto; display: block; filter: brightness(1.2) contrast(1.1); mix-blend-mode: screen; transition: var(--transition); }
    .nav-links a { text-decoration: none; color: var(--text-color); margin-left: 3rem; font-weight: 500; text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem; transition: var(--transition); }
    .nav-links a:hover, .nav-links a.active { color: var(--accent-color); }
    .cta-nav { border: 1px solid var(--accent-color); padding: 0.8rem 1.8rem !important; background: transparent; color: var(--accent-color) !important; font-weight: 700; }
    .hero { min-height: 100vh; display: flex; align-items: center; padding: 100px 8% 0; gap: 8%; }
    .hero-content { flex: 1.5; }
    .hero-content h1 { font-size: 5rem; line-height: 1.05; margin-bottom: 2rem; letter-spacing: -2px; }
    .hero-subtitle { font-size: 1.3rem; color: var(--secondary-text); margin-bottom: 3rem; max-width: 600px; font-weight: 300; }
    .hero-btns { display: flex; gap: 2rem; }
    .btn-primary { padding: 1.2rem 3rem; background: var(--accent-color); color: #000; text-decoration: none; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); display: inline-block; }
    .btn-secondary { padding: 1.2rem 3rem; background: transparent; color: var(--text-color); text-decoration: none; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); border: 1px solid rgba(255, 255, 255, 0.2); display: inline-block; }
    .hero-image { flex: 1; }
    .portrait-img { width: 100%; max-width: 550px; z-index: 2; display: block; filter: drop-shadow(0 0 30px rgba(212, 175, 55, 0.1)) contrast(1.1) brightness(1.1); mix-blend-mode: screen; mask-image: linear-gradient(to bottom, black 80%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%); }
    .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 3rem; padding: 8rem 8%; }
    .service-card { background: var(--glass-bg); backdrop-filter: blur(30px); border: 1px solid var(--glass-border); transition: var(--transition); padding: 2.5rem; display: flex; flex-direction: column; }
    .service-card h3 { font-size: 1.5rem; margin-bottom: 1rem; }
    .service-card p { color: var(--secondary-text); margin-bottom: 2rem; font-size: 0.95rem; }
    .btn-text { color: var(--accent-color); text-decoration: none; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem; }
    .reveal-item { opacity: 0; transform: translateY(40px); transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
    .reveal-item.in-view { opacity: 1; transform: translateY(0); }
    footer { padding: 4rem; text-align: center; color: var(--secondary-text); font-size: 0.7rem; letter-spacing: 2px; border-top: 1px solid rgba(255, 255, 255, 0.05); }
    @media (max-width: 1024px) { .hero { flex-direction: column; text-align: center; } .hero-content h1 { font-size: 3.5rem; } .nav-links { display: none; } }
  </style>
</head>
<body>
  <nav class="navbar">
    <div class="logo">
      <a href="/"><img src="https://edson-keith-portfolio-2026-v2.netlify.app/logo.png" alt="Logo" class="logo-img"></a>
    </div>
    <div class="nav-links">
      <a href="./" class="active">Início</a>
      <a href="./sobre">Sobre Mim</a>
      <a href="./servicos">Serviços</a>
      <a href="./loja">Loja</a>
      <a href="https://wa.me/351926004345" class="cta-nav">WhatsApp</a>
    </div>
  </nav>
  <main>
    <section class="hero">
      <div class="hero-content reveal-item">
        <span style="color: var(--accent-color); text-transform: uppercase; letter-spacing: 5px; display: block; margin-bottom: 1rem;">Arquitetura Digital</span>
        <h1>Edson <span>Keith</span></h1>
        <p class="hero-subtitle">Elevando marcas ao patamar de luxo através de design futurista e tecnologia de ponta.</p>
        <div class="hero-btns">
          <a href="./servicos" class="btn-primary">Ver Serviços</a>
          <a href="./sobre" class="btn-secondary">A Minha Visão</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="https://edson-keith-portfolio-2026-v2.netlify.app/edson-hero.png" alt="Portrait" class="portrait-img">
      </div>
    </section>
    <section id="servicos" class="services-grid">
      <div class="service-card reveal-item">
        <h3>Social Media</h3>
        <p>Gestão estratégica que transforma seguidores em clientes fiéis. Conteúdo de alto impacto.</p>
        <a href="./servicos" class="btn-text">Saber Mais →</a>
      </div>
      <div class="service-card reveal-item">
        <h3>Programação</h3>
        <p>Aplicações e Websites de alta performance. Código limpo e focado em conversão.</p>
        <a href="./servicos" class="btn-text">Saber Mais →</a>
      </div>
      <div class="service-card reveal-item">
        <h3>Creative Design</h3>
        <p>Identidade visual luxuosa para marcas de elite.</p>
        <a href="./servicos" class="btn-text">Saber Mais →</a>
      </div>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 EDSON KEITH — DIGITAL ATELIER.</p>
  </footer>
  <script>
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in-view');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));
  </script>
</body>
</html>
`; 
  }
  
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
});
