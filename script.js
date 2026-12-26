/**
 * Update your LinkedIn and GitHub URLs below once ready.
 * Example:
 *   linkedin: 'https://www.linkedin.com/in/your-handle/',
 *   github: 'https://github.com/your-username',
 */
const SITE_CONFIG = {
  email: 'suryayadagiri774@gmail.com',
  linkedin: '',
  github: '',
};

const PROJECTS = {
  secureface: {
    category: 'Biometrics · Machine Learning',
    title: 'SecureFace – Privacy-Preserving Facial Recognition',
    bullets: [
      'Developed a facial recognition application using Python, DeepFace, and machine learning techniques.',
      'Processed facial data and generated biometric embeddings for authentication.',
      'Implemented secure biometric data processing concepts for privacy-focused facial recognition.',
      'Applied debugging, testing, and problem-solving techniques during application development.',
    ],
    tags: ['Python', 'DeepFace', 'Machine Learning', 'Biometrics'],
  },
  vehicle: {
    category: 'Computer Vision · OCR',
    title: 'Vehicle Speed and Number Plate Detection System',
    bullets: [
      'Developed a Python-based computer vision application for vehicle detection, speed estimation, and number plate recognition.',
      'Used OpenCV and object detection techniques to process image and video data.',
      'Applied OCR techniques to extract information from detected vehicle number plates.',
      'Performed data processing, debugging, and testing to improve application functionality.',
    ],
    tags: ['Python', 'OpenCV', 'Object Detection', 'OCR'],
  },
  companion: {
    category: 'NLP · Multi-Modal AI',
    title: 'AI-Based Mental Health Companion',
    bullets: [
      'Designed an AI-based application concept for processing text, facial expressions, and voice inputs.',
      'Used Python, Flask, NLP techniques, and OpenCV for processing multi-modal inputs.',
      'Applied sentiment analysis and conversational AI concepts to develop automated responses.',
      'Developed understanding of AI-based applications, natural language processing, and multi-modal data processing.',
    ],
    tags: ['Python', 'Flask', 'NLP', 'OpenCV', 'Sentiment Analysis'],
  },
};

// Toast helper
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('visible');
  }, 2800);
}

// Header scroll state + reading progress bar
const header = document.querySelector('.site-header');
const progressBar = document.getElementById('scroll-progress');
let scrollTicking = false;

function updateScrollUI() {
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  if (header) {
    header.classList.toggle('scrolled', scrollY > 12);
  }
  if (progressBar) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
  scrollTicking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  },
  { passive: true }
);
updateScrollUI();

// Subtle cursor spotlight on interactive cards
if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
}

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('surya-portfolio-theme', next);
    } catch (e) {}
  });
}

// Mobile nav toggle
const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (
      siteNav.classList.contains('open') &&
      !siteNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// LinkedIn / GitHub profile links
document.querySelectorAll('[data-profile-link]').forEach((anchor) => {
  const key = anchor.getAttribute('data-profile-link');
  const url = SITE_CONFIG[key];
  if (url) {
    anchor.setAttribute('href', url);
    anchor.setAttribute('target', '_blank');
    anchor.setAttribute('rel', 'noopener noreferrer');
  } else {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      const label = key === 'linkedin' ? 'LinkedIn' : 'GitHub';
      showToast(`Add your ${label} URL in script.js (SITE_CONFIG.${key})`);
    });
  }
});

// Copy buttons with icon feedback
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    const labelEl = btn.querySelector('.copy-text');
    const original = labelEl ? labelEl.textContent : btn.textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
      }
      btn.classList.add('copied');
      if (labelEl) labelEl.textContent = 'Copied';
      showToast(`Copied: ${text}`);
      setTimeout(() => {
        btn.classList.remove('copied');
        if (labelEl) labelEl.textContent = original;
      }, 1800);
    } catch (e) {
      showToast('Could not copy automatically. Please select and copy.');
    }
  });
});

// Project details modal
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalBullets = document.getElementById('modal-bullets');
const modalTags = document.getElementById('modal-tags');
let lastFocused = null;

function openProjectModal(key) {
  const project = PROJECTS[key];
  if (!project || !modal) return;
  lastFocused = document.activeElement;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalBullets.innerHTML = project.bullets.map((item) => `<li>${item}</li>`).join('');
  modalTags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join('');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
}

document.querySelectorAll('[data-project]').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project')));
});

if (modalClose) modalClose.addEventListener('click', closeProjectModal);
if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProjectModal();
  });
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeProjectModal();
});

// Contact form -> prefilled mailto link
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const message = document.getElementById('sender-message').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Surya,\n\n${message}\n\nBest,\n${name}\n${email}`);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    showToast('Opening your email app…');
  });
}

// Active nav link & staggered scroll reveal
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-32% 0px -56% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

// Dynamic copyright year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
