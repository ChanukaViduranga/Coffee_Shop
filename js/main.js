// ===== VCaffee Main JavaScript =====

// ─── Page Loader ───────────────────────────────────────────────
(function () {
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = `
    <div style="text-align:center">
      <div style="font-family:'Dancing Script',cursive;font-size:2.5rem;color:#d89a47;margin-bottom:12px">VCaffee</div>
      <div style="display:flex;gap:8px;justify-content:center;">
        ${[1,2,3].map((_, i) => `<div style="width:8px;height:8px;border-radius:50%;background:#a8601e;animation:dotPulse 1.2s ease ${i*0.2}s infinite"></div>`).join('')}
      </div>
    </div>
    <style>
      @keyframes dotPulse {
        0%,80%,100%{transform:scale(0.6);opacity:0.4}
        40%{transform:scale(1.2);opacity:1}
      }
    </style>`;
  document.body.prepend(loader);
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 600);
    }, 400);
  });
})();

// ─── Navbar Scroll Effect ───────────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ─── Mobile Menu ────────────────────────────────────────────────
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}

// ─── Scroll Reveal ──────────────────────────────────────────────
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.style.animationDelay || '0s';
        const delayMs = parseFloat(delay) * 1000;
        setTimeout(() => {
          entry.target.classList.add('active');
        }, delayMs);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
}
initReveal();

// ─── Hero Floating Particles ─────────────────────────────────────
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay = Math.random() * 4 + 's';
    p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
    particlesContainer.appendChild(p);
    setTimeout(() => p.remove(), 14000);
  }
  setInterval(createParticle, 600);
  // Initial burst
  for (let i = 0; i < 10; i++) createParticle();
}

// ─── Menu Category Filter ────────────────────────────────────────
function initMenuFilter() {
  const btns = document.querySelectorAll('.menu-category-btn');
  const cards = document.querySelectorAll('.menu-item-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;

      cards.forEach(card => {
        if (cat === 'all' || card.dataset.category === cat) {
          card.style.display = '';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
initMenuFilter();

// ─── Gallery Lightbox ─────────────────────────────────────────────
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!galleryItems.length) return;

  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `
    <button id="lb-close" style="position:absolute;top:24px;right:24px;background:rgba(168,96,30,0.3);border:1px solid rgba(216,154,71,0.3);border-radius:50%;width:44px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:white;font-size:20px;transition:all .3s ease" onmouseover="this.style.background='rgba(168,96,30,0.6)'" onmouseout="this.style.background='rgba(168,96,30,0.3)'">✕</button>
    <button id="lb-prev" style="position:absolute;left:24px;background:rgba(168,96,30,0.3);border:1px solid rgba(216,154,71,0.3);border-radius:50%;width:48px;height:48px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:white;font-size:22px;transition:all .3s ease">‹</button>
    <img id="lb-img" src="" alt="Gallery" style="max-width:90vw;max-height:85vh;object-fit:contain;border-radius:12px;box-shadow:0 0 80px rgba(168,96,30,0.3)"/>
    <button id="lb-next" style="position:absolute;right:80px;background:rgba(168,96,30,0.3);border:1px solid rgba(216,154,71,0.3);border-radius:50%;width:48px;height:48px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:white;font-size:22px;transition:all .3s ease">›</button>`;
  document.body.appendChild(lb);

  let currentIdx = 0;
  const imgSrcs = Array.from(galleryItems).map(item => item.querySelector('img').src);

  function openLightbox(idx) {
    currentIdx = idx;
    document.getElementById('lb-img').src = imgSrcs[idx];
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => openLightbox(idx));
  });

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + imgSrcs.length) % imgSrcs.length;
    document.getElementById('lb-img').src = imgSrcs[currentIdx];
  });
  document.getElementById('lb-next').addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % imgSrcs.length;
    document.getElementById('lb-img').src = imgSrcs[currentIdx];
  });
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') document.getElementById('lb-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lb-next').click();
  });
}
initLightbox();

// ─── Contact Form ───────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('#submitBtn');
    const origText = btn.innerHTML;
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '✓ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #2d7a3a, #1a5228)';
      showToast('☕ Thanks! We\'ll get back to you soon.');
      form.reset();
      setTimeout(() => {
        btn.innerHTML = origText;
        btn.disabled = false;
        btn.style.background = '';
      }, 3000);
    }, 1600);
  });
}
initContactForm();

// ─── Toast Notification ──────────────────────────────────────────
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

// ─── Active Nav Link ─────────────────────────────────────────────
(function () {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active-nav');
      link.style.color = '#e5b876';
    } else {
      link.classList.remove('active-nav');
    }
  });
})();

// ─── Smooth Scroll ───────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Number Counter Animation ─────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.textContent);
  if (isNaN(target)) return;
  const suffix = el.textContent.replace(/[0-9]/g, '');
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + suffix;
    }
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.font-playfair.text-4xl').forEach(animateCounter);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.flex.flex-col.sm\\:flex-row.gap-8').forEach(el => {
  statObserver.observe(el);
});

console.log('%cVCaffee ☕', 'color:#d89a47;font-size:24px;font-family:serif;font-weight:bold;');
console.log('%cBrew the Moment', 'color:#a8601e;font-size:14px;font-style:italic;');
