document.getElementById('year').textContent = new Date().getFullYear();

/* Navbar scroll shadow */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  backToTop.classList.toggle('show', window.scrollY > 500);
});

/* Mobile nav toggle */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('open'))
);

/* Portfolio filtering */
const filterTabs = document.getElementById('filterTabs');
const cards = document.querySelectorAll('#portfolioGrid .portfolio-card');
filterTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  filterTabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filter = btn.dataset.filter;
  cards.forEach(card => {
    const show = filter === 'all' || card.dataset.cat === filter;
    card.style.display = show ? '' : 'none';
  });
});

/* Lightbox for images */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('[data-lightbox]').forEach(thumb => {
  thumb.addEventListener('click', () => {
    lightboxImg.src = thumb.getAttribute('data-lightbox');
    lightboxImg.alt = thumb.querySelector('img')?.alt || '';
    lightbox.classList.add('active');
  });
});

function closeLightbox() { lightbox.classList.remove('active'); lightboxImg.src = ''; }
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

/* Back to top */
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
