// Этот файл строит страницу на основе данных из content.js.
// Редактировать его не нужно — весь контент меняется в content.js.

// ---- Применяем цвета темы ----
const root = document.documentElement;
root.style.setProperty('--accent', siteData.theme.accent);
root.style.setProperty('--bg', siteData.theme.background);
root.style.setProperty('--bg-alt', siteData.theme.backgroundAlt);
root.style.setProperty('--text', siteData.theme.text);
root.style.setProperty('--text-muted', siteData.theme.textMuted);

// ---- Шапка / hero ----
document.getElementById('page-title').textContent = siteData.name + ' — Портфолио';
document.getElementById('logo-name').textContent = siteData.name;
document.getElementById('hero-title').textContent = siteData.heroTitle;
document.getElementById('hero-subtitle').textContent = siteData.heroSubtitle;
document.getElementById('hero-cta-primary').textContent = siteData.heroCtaPrimary;
document.getElementById('hero-cta-secondary').textContent = siteData.heroCtaSecondary;

// ---- Обо мне ----
document.getElementById('about-text').textContent = siteData.about;

// ---- Услуги ----
const servicesGrid = document.getElementById('services-grid');
siteData.services.forEach(service => {
  const card = document.createElement('div');
  card.className = 'service-card reveal';
  card.innerHTML = `<h3>${service.title}</h3><p>${service.description}</p>`;
  servicesGrid.appendChild(card);
});

// ---- Навыки ----
const skillsList = document.getElementById('skills-list');
siteData.skills.forEach(skill => {
  const tag = document.createElement('span');
  tag.className = 'skill-tag';
  tag.textContent = skill;
  skillsList.appendChild(tag);
});

// ---- Проекты ----
const grid = document.getElementById('project-grid');
siteData.projects.forEach(project => {
  const card = document.createElement('article');
  card.className = 'project-card';

  const tagsHtml = (project.tags || []).map(t => `<span class="tag">${t}</span>`).join('');

  card.classList.add('reveal');
  card.innerHTML = `
    <div class="project-thumb">Скриншот / превью</div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="project-tags">${tagsHtml}</div>
    <div class="project-links">
      <a href="${project.demoLink}">Демо →</a>
      <a href="${project.codeLink}">Код →</a>
    </div>
  `;
  grid.appendChild(card);
});

// ---- Призыв к действию ----
document.getElementById('cta-title').textContent = siteData.cta.title;
document.getElementById('cta-text').textContent = siteData.cta.text;
const ctaBtn = document.getElementById('cta-button');
ctaBtn.textContent = siteData.cta.buttonText;
ctaBtn.href = siteData.contact.telegram;

// ---- Контакты ----
document.getElementById('contact-email').textContent = siteData.contact.email;
document.getElementById('contact-email').href = 'mailto:' + siteData.contact.email;
document.getElementById('contact-github').href = siteData.contact.github;
document.getElementById('contact-linkedin').href = siteData.contact.linkedin;
document.getElementById('contact-telegram').href = siteData.contact.telegram;
document.getElementById('copyright').textContent = '© 2026 ' + siteData.name + '. Все права защищены.';

// ---- Плавный скролл по меню ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ---- Анимация появления блоков при прокрутке ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ==================================================================
// ЭФФЕКТЫ ("вау"-часть) — ничего здесь редактировать не нужно
// ==================================================================

// ---- 1. Печатающийся текст в hero (эффект терминала) ----
(function typingEffect() {
  const el = document.getElementById('typing-text');
  const words = siteData.typingWords || [];
  if (!el || words.length === 0) return;

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const currentWord = words[wordIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = currentWord.slice(0, charIndex);
      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(tick, 1400); // пауза перед стиранием
        return;
      }
    } else {
      charIndex--;
      el.textContent = currentWord.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 80);
  }
  tick();
})();

// ---- 2. Кастомный курсор ----
(function customCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor || window.matchMedia('(pointer: coarse)').matches) return; // не мешаем на телефонах

  let x = 0, y = 0, cx = 0, cy = 0;

  window.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
  });

  function loop() {
    cx += (x - cx) * 0.2;
    cy += (y - cy) * 0.2;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll('a, button, .project-card, .service-card').forEach(target => {
    target.addEventListener('mouseenter', () => cursor.classList.add('cursor-grow'));
    target.addEventListener('mouseleave', () => cursor.classList.remove('cursor-grow'));
  });
})();

// ---- 3. 3D-наклон карточек при наведении ----
(function tiltEffect() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.project-card, .service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${py * -8}deg) rotateY(${px * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ---- 4. Анимированный фон из частиц ----
(function particlesBackground() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      if (mouse.x !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          p.x += dx / dist * 0.6;
          p.y += dy / dist * 0.6;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(210,205,255,0.55)';
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(210,205,255,${0.18 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();
