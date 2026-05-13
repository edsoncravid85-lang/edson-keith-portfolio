import './style.css'

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.05,
  rootMargin: '0px 0px 100px 0px'
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, observerOptions);

const initAnimations = () => {
  const animatedElements = document.querySelectorAll('.reveal-item, .service-card, .hero-content, .glass-card, .section-header, .story-card, .about-text, .gallery-item, .product-card');
  
  animatedElements.forEach((el, index) => {
    el.style.transitionDelay = `${index * 0.05}s`;
    if (!el.classList.contains('reveal-item')) {
      el.classList.add('reveal-item');
    }
    observer.observe(el);
  });
};

const highlightNav = () => {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath.split('/').pop() || (currentPath === '/' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });
};

const initMobileMenu = () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });
  }
};

const initMagneticButtons = () => {
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .cta-nav, .whatsapp-card');
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const position = btn.getBoundingClientRect();
      const x = e.clientX - position.left - position.width / 2;
      const y = e.clientY - position.top - position.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px) scale(1)`;
    });
  });
};

const initCustomCursor = () => {
  if (window.innerWidth <= 1024) return;
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');
  if (!cursor || !follower) return;

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    follower.animate({
      left: `${e.clientX - 20}px`,
      top: `${e.clientY - 20}px`
    }, { duration: 500, fill: "forwards" });
  });
  
  document.querySelectorAll('a, button, .clickable, .concierge-trigger, .concierge-opt').forEach(el => {
    el.addEventListener('mouseenter', () => {
      follower.style.transform = 'scale(1.5)';
      follower.style.background = 'rgba(212, 175, 55, 0.15)';
    });
    el.addEventListener('mouseleave', () => {
      follower.style.transform = 'scale(1)';
      follower.style.background = 'transparent';
    });
  });
};

const initHeroParallax = () => {
  const heroImg = document.querySelector('.image-wrapper-seamless');
  if (!heroImg) return;
  document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.clientX) / 25;
    const yAxis = (window.innerHeight / 2 - e.clientY) / 25;
    heroImg.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
  });
};

const initPreloader = () => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => { preloader.style.display = 'none'; }, 400);
    }, 600); 
  });
};

// Digital Concierge Logic
const initConcierge = () => {
  const trigger = document.getElementById('concierge-trigger');
  const overlay = document.getElementById('concierge-overlay');
  const close = document.querySelector('.concierge-close');
  const options = document.querySelectorAll('.concierge-opt');

  if (!trigger || !overlay) return;

  trigger.addEventListener('click', () => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const closeConcierge = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  if (close) close.addEventListener('click', closeConcierge);

  options.forEach(opt => {
    opt.addEventListener('click', () => {
      const target = opt.getAttribute('data-target');
      closeConcierge();
      setTimeout(() => {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    });
  });
};

// Dynamic Greeting
const initGreeting = () => {
  const greetingEl = document.getElementById('dynamic-greeting');
  if (!greetingEl) return;
  const hour = new Date().getHours();
  let greeting = "Arquitetura Digital";
  if (hour >= 5 && hour < 12) greeting = "Bom dia. Vamos elevar a tua marca?";
  else if (hour >= 12 && hour < 18) greeting = "Boa tarde. Pronto para o próximo nível?";
  else greeting = "Boa noite. A visão não descansa.";
  greetingEl.innerText = greeting;
};

// Dopamine Reactions & Particle Engine
const initReactions = () => {
  const reactBtns = document.querySelectorAll('.react-btn');
  
  // Load existing counts from localStorage
  reactBtns.forEach(btn => {
    const cardId = btn.closest('.service-card').querySelector('h3').innerText;
    const type = btn.getAttribute('data-type');
    const storageKey = `react_${cardId}_${type}`;
    const savedCount = localStorage.getItem(storageKey) || 0;
    btn.querySelector('.count').innerText = savedCount;
    
    btn.addEventListener('click', (e) => {
      let count = parseInt(btn.querySelector('.count').innerText);
      count++;
      btn.querySelector('.count').innerText = count;
      localStorage.setItem(storageKey, count);
      
      // Explosion Effect
      createExplosion(e.clientX, e.clientY);
      
      // Visual feedback
      btn.classList.add('active');
      setTimeout(() => btn.classList.remove('active'), 200);
    });
  });
};

const createExplosion = (x, y) => {
  const particles = 15;
  for (let i = 0; i < particles; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 2 + Math.random() * 5;
    const destinationX = Math.cos(angle) * 100 * Math.random();
    const destinationY = Math.sin(angle) * 100 * Math.random();
    
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.setProperty('--x', `${destinationX}px`);
    p.style.setProperty('--y', `${destinationY}px`);
    
    p.style.animation = `particle-fade ${0.5 + Math.random()}s forwards ease-out`;
    
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  }
};

// Brand Stories Logic
const initStories = () => {
  const stories = document.querySelectorAll('.story-circle');
  stories.forEach(story => {
    story.addEventListener('click', () => {
      stories.forEach(s => s.classList.remove('active'));
      story.classList.add('active');
      
      // Scroll to related section if exists
      const target = story.getAttribute('data-story');
      const section = document.getElementById('servicos');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    });
  });
};

const initVideoToggle = () => {
  const video = document.getElementById('edsonVideo');
  const btn = document.getElementById('muteToggleBtn');
  const icon = document.getElementById('muteIcon');
  const text = document.getElementById('muteText');

  if (!video || !btn) return;

  btn.addEventListener('click', () => {
    video.muted = !video.muted;
    if (video.muted) {
      text.innerText = 'Ligar Som';
      icon.innerHTML = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>';
    } else {
      text.innerText = 'Desligar Som';
      icon.innerHTML = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>';
    }
  });
};

const init = () => {
  initAnimations();
  highlightNav();
  initMobileMenu();
  initMagneticButtons();
  initCustomCursor();
  initHeroParallax();
  initPreloader();
  initConcierge();
  initGreeting();
  initReactions();
  initStories();
  initVideoToggle();

  setTimeout(() => {
    document.querySelectorAll('.reveal-item').forEach(el => el.classList.add('in-view'));
  }, 100);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

console.log("🚀 Portfólio Edson Keith: Concierge Mode Active.");
