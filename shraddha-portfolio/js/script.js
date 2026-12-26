/* Small, dependency-free interactions keep the portfolio quick to load. */
const nav = document.querySelector('.nav-links');
const menuToggle = document.querySelector('.menu-toggle');
const navItems = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Open and close the mobile navigation, including keyboard and link activation.
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});
navItems.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

// Reveal content as it enters view. Everything is visible without observer support.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add('is-visible'));

// Highlight the navigation destination that currently occupies the viewport.
const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) navItems.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}

// A lightweight typing loop gives the hero a little motion without a library.
const roles = ['Web Developer', 'Python Programmer', 'Technology Enthusiast', 'Creative Learner'];
const typedRole = document.querySelector('#typed-role');
if (!reducedMotion) {
  let roleIndex = 0, charIndex = roles[0].length, deleting = true;
  const typeNext = () => {
    const phrase = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    typedRole.textContent = phrase.slice(0, charIndex);
    let delay = deleting ? 45 : 75;
    if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350; }
    if (charIndex >= roles[roleIndex].length && !deleting) { deleting = true; delay = 1500; }
    window.setTimeout(typeNext, delay);
  };
  window.setTimeout(typeNext, 1600);
}

// Back-to-top control becomes available after a little scrolling.
const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 600), { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
document.querySelector('#year').textContent = new Date().getFullYear();

// Certificate viewer: navigation wraps around and zoom is limited to sensible bounds.
const certificateData = [
  { file: 'assets/certificates/cybersecurity-certificate.webp', title: 'Cybersecurity Training Workshop — Ranyorq Cyber Solutions' },
  { file: 'assets/certificates/ai-masterclass.webp', title: 'AI Masterclass — MKCL' },
  { file: 'assets/certificates/techventure-certificate.webp', title: 'TechVenture 2026 — Certificate of Participation' },
  { file: 'assets/certificates/python-certificate.webp', title: 'MKCL Certified Python (Foundations) — 93% Marks' }
];
// If an original image has not yet been copied in, keep its explicit placeholder visible.
document.querySelectorAll('.certificate-image').forEach(button => {
  const image = button.querySelector('img');
  image.addEventListener('error', () => { image.style.display = 'none'; button.querySelector('.missing-image').style.display = 'grid'; });
  image.addEventListener('load', () => { image.style.display = 'block'; button.querySelector('.missing-image').style.display = 'none'; });
});
const modal = document.querySelector('.certificate-modal');
const modalImage = modal.querySelector('.modal-content img');
const modalCaption = modal.querySelector('.modal-caption');
const zoomLabel = modal.querySelector('.zoom-controls span');
let currentCertificate = 0, zoom = 1;
function showCertificate(index) {
  currentCertificate = (index + certificateData.length) % certificateData.length;
  const certificate = certificateData[currentCertificate];
  modalImage.src = certificate.file;
  modal.querySelector('.modal-content').classList.remove('image-missing');
  modalImage.alt = certificate.title;
  modalCaption.textContent = `${currentCertificate + 1} / ${certificateData.length} · ${certificate.title}`;
  zoom = 1; updateZoom();
}
modalImage.addEventListener('error', () => modal.querySelector('.modal-content').classList.add('image-missing'));
modalImage.addEventListener('load', () => modal.querySelector('.modal-content').classList.remove('image-missing'));
function updateZoom() { modalImage.style.transform = `scale(${zoom})`; zoomLabel.textContent = `${Math.round(zoom * 100)}%`; }
document.querySelectorAll('.certificate-card').forEach(card => card.querySelector('.certificate-image').addEventListener('click', () => {
  showCertificate(Number(card.dataset.certificate)); modal.showModal();
}));
document.querySelectorAll('.certificate-card .text-link').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.certificate-card'); showCertificate(Number(card.dataset.certificate)); modal.showModal();
}));
modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.querySelector('.modal-prev').addEventListener('click', () => showCertificate(currentCertificate - 1));
modal.querySelector('.modal-next').addEventListener('click', () => showCertificate(currentCertificate + 1));
modal.querySelector('.zoom-in').addEventListener('click', () => { zoom = Math.min(2.5, zoom + .25); updateZoom(); });
modal.querySelector('.zoom-out').addEventListener('click', () => { zoom = Math.max(.5, zoom - .25); updateZoom(); });
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
modal.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') showCertificate(currentCertificate + 1);
  if (event.key === 'ArrowLeft') showCertificate(currentCertificate - 1);
});

// Validate locally, then provide an honest mailto handoff because no email service is configured.
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) {
    formStatus.textContent = 'Please complete each field with a valid email address.';
    formStatus.classList.add('error'); return;
  }
  const fields = new FormData(contactForm);
  const subject = encodeURIComponent(fields.get('subject'));
  const body = encodeURIComponent(`From: ${fields.get('name')} (${fields.get('email')})\n\n${fields.get('message')}`);
  formStatus.classList.remove('error');
  formStatus.textContent = 'Opening your email app to send this message…';
  window.location.href = `mailto:shraddhap0210@gmail.com?subject=${subject}&body=${body}`;
});

// A subtle follower cursor is enabled only for mouse-like desktop devices.
const cursor = document.querySelector('.custom-cursor');
if (window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
  window.addEventListener('mousemove', event => { cursor.style.left = `${event.clientX}px`; cursor.style.top = `${event.clientY}px`; cursor.classList.add('active'); }, { passive: true });
  document.querySelectorAll('a,button').forEach(element => {
    element.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    element.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}
