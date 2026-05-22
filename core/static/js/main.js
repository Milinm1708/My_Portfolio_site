/* ============================================
   MILIN MEHTA PORTFOLIO - MAIN JS
   Premium Interactive Features
============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Loader ──────────────────────────────────
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('hidden');
  }, 1900);

  // ── Particles Canvas ────────────────────────
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.6 ? '#38bdf8' : Math.random() > 0.5 ? '#818cf8' : '#34d399';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Create 120 particles
    for (let i = 0; i < 120; i++) particles.push(new Particle());

    function drawConnections() {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 100) * 0.08;
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      drawConnections();
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ── Custom Cursor ────────────────────────────
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');

  if (cursor && follower && window.innerWidth > 768) {
    let mx = 0, my = 0, fx = 0, fy = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    function animCursor() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
      requestAnimationFrame(animCursor);
    }
    animCursor();

    document.querySelectorAll('a, button, .btn, .filter-btn, .project-card, .skill-card').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); follower.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); follower.classList.remove('hover'); });
    });
  }

  // ── Scroll Progress ──────────────────────────
  const progressBar = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    if (progressBar) progressBar.style.width = scrolled + '%';
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      const bottom = top + sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        document.querySelectorAll('.nav-links a').forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + sec.id) a.classList.add('active');
        });
      }
    });
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ── Mobile Nav ───────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ── Typing Animation ─────────────────────────
  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    const phrases = [
      'Python Developer',
      'Django Developer',
      'ML Enthusiast',
      'Full Stack Developer',
      'Problem Solver'
    ];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;

    function type() {
      const phrase = phrases[phraseIdx];
      if (isDeleting) {
        typedEl.textContent = phrase.substring(0, charIdx - 1);
        charIdx--;
      } else {
        typedEl.textContent = phrase.substring(0, charIdx + 1);
        charIdx++;
      }

      let speed = isDeleting ? 60 : 100;

      if (!isDeleting && charIdx === phrase.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 400;
      }
      setTimeout(type, speed);
    }
    setTimeout(type, 800);
  }

  // ── Scroll Animations ────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el));

  // ── Animated Counters ────────────────────────
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current) + suffix;
        }, 25);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  // ── Skill Bar Animations ─────────────────────
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.getAttribute('data-width') + '%';
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('#skills').forEach(el => skillObserver.observe(el));

  // ── Project Filters ──────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.style.display = show ? 'flex' : 'none';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        if (show) {
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        }
      });
    });
  });

  // ── Contact Form AJAX ────────────────────────
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = contactForm.querySelector('[type=submit]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<span>Sending...</span> ⏳';
      btn.disabled = true;

      // Clear previous errors
      contactForm.querySelectorAll('.error-msg').forEach(el => el.remove());
      contactForm.querySelectorAll('.form-control').forEach(el => el.classList.remove('error'));

      const formData = new FormData(contactForm);

      try {
        const res = await fetch('/contact/', {
          method: 'POST',
          headers: { 'X-CSRFToken': getCookie('csrftoken') },
          body: formData,
        });
        const data = await res.json();

        if (data.status === 'success') {
          showToast(data.message, 'success');
          contactForm.reset();
        } else {
          showToast(data.message, 'error');
          if (data.errors) {
            Object.entries(data.errors).forEach(([field, msg]) => {
              const input = contactForm.querySelector(`[name=${field}]`);
              if (input) {
                input.classList.add('error');
                const errEl = document.createElement('span');
                errEl.className = 'error-msg';
                errEl.style.cssText = 'color:#f87171;font-size:0.75rem;margin-top:4px;display:block;';
                errEl.textContent = msg;
                input.parentNode.appendChild(errEl);
              }
            });
          }
        }
      } catch (err) {
        showToast('Something went wrong. Please try again.', 'error');
      }

      btn.innerHTML = originalText;
      btn.disabled = false;
    });
  }

  function getCookie(name) {
    return document.cookie.split(';').map(c => c.trim())
      .find(c => c.startsWith(name + '='))?.split('=')[1] || '';
  }

  // ── Toast Notifications ──────────────────────
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✅' : '❌';
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span class="toast-text">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4500);
  }

  // ── AI Chatbot ───────────────────────────────
  const chatToggle = document.getElementById('chatbot-toggle');
  const chatWindow = document.getElementById('chatbot-window');
  const chatClose = document.getElementById('chatbot-close');
  const chatInput = document.getElementById('chatbot-input');
  const chatSend = document.getElementById('chatbot-send');
  const chatMessages = document.getElementById('chatbot-messages');

  const knowledgeBase = {
    greet: ['hello', 'hi', 'hey', 'good morning', 'good evening'],
    name: ['who are you', 'what is your name', 'name', 'introduce'],
    skills: ['skills', 'technologies', 'tech stack', 'what can you do', 'expertise', 'know'],
    projects: ['projects', 'portfolio', 'work', 'built', 'created', 'developed'],
    education: ['education', 'study', 'college', 'degree', 'student', 'university', 'engineering'],
    contact: ['contact', 'email', 'reach', 'hire', 'phone', 'connect'],
    experience: ['experience', 'years', 'professional'],
    github: ['github', 'code', 'repository', 'repo'],
    location: ['location', 'where', 'city', 'based', 'india'],
  };

  const responses = {
    greet: "Hey there! 👋 I'm Milin's AI assistant. Ask me anything about Milin — his skills, projects, education, or how to get in touch!",
    name: "I'm Milin Mehta — a passionate Full Stack Developer specializing in Python, Django, and modern web technologies. I'm also a Final Year Computer Engineering student! 🚀",
    skills: "Milin is skilled in:\n🐍 Python & Django (Backend)\n🌐 HTML, CSS, JavaScript (Frontend)\n🗄️ MySQL & SQLite (Databases)\n🔧 Git & GitHub (Version Control)\n🤖 Machine Learning & AI",
    projects: "Milin has built some cool projects:\n🧠 AI Human Activity Recognition System\n🏥 Healthcare Chatbot\n📄 AI Resume Analyzer\n💼 Smart Portfolio Website\n\nCheck the Projects section for details!",
    education: "Milin is a Final Year Computer Engineering Student. He's passionate about combining academic knowledge with real-world development skills in Python, Django, and AI/ML. 🎓",
    contact: "You can reach Milin through:\n📧 Email: milin@example.com\n💼 LinkedIn: /in/milinmehta\n🐱 GitHub: /milinmehta\n\nOr use the Contact Form on this page!",
    experience: "Milin has hands-on experience building full-stack web apps with Django, AI/ML projects, and frontend development. He's actively building his portfolio for software engineering placements! 💻",
    github: "Check out Milin's GitHub for all his open-source projects and contributions! The link is in the social icons section of this portfolio. ⭐",
    location: "Milin is based in India 🇮🇳 and is open to remote opportunities worldwide!",
    default: "Great question! 🤔 I can tell you about Milin's **skills**, **projects**, **education**, or **contact info**. What would you like to know?",
  };

  function getResponse(msg) {
    const lower = msg.toLowerCase();
    for (const [key, triggers] of Object.entries(knowledgeBase)) {
      if (triggers.some(t => lower.includes(t))) {
        return responses[key];
      }
    }
    return responses.default;
  }

  function addMessage(text, sender = 'bot') {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    chatMessages?.appendChild(div);
    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function botRespond(userMsg) {
    setTimeout(() => addMessage(getResponse(userMsg), 'bot'), 600);
  }

  function sendMessage() {
    const msg = chatInput?.value.trim();
    if (!msg) return;
    addMessage(msg, 'user');
    chatInput.value = '';
    botRespond(msg);
  }

  chatToggle?.addEventListener('click', () => {
    chatWindow?.classList.toggle('hidden');
    if (!chatWindow?.classList.contains('hidden') && chatMessages?.children.length === 0) {
      setTimeout(() => addMessage("Hello! 👋 I'm Milin's AI assistant. Ask me about his skills, projects, education, or how to hire him!", 'bot'), 300);
    }
  });

  chatClose?.addEventListener('click', () => chatWindow?.classList.add('hidden'));

  chatSend?.addEventListener('click', sendMessage);

  chatInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage();
  });

  document.querySelectorAll('.chat-suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
      chatInput.value = btn.textContent;
      sendMessage();
    });
  });

  // Start hidden
  chatWindow?.classList.add('hidden');

  // ── Theme Switcher ───────────────────────────
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('light-theme');
      themeToggle.textContent = document.documentElement.classList.contains('light-theme') ? '🌙' : '☀️';
    });
  }

  // ── Lazy Load Images ─────────────────────────
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.src = entry.target.dataset.src;
        imgObserver.unobserve(entry.target);
      }
    });
  });
  lazyImages.forEach(img => imgObserver.observe(img));

});
