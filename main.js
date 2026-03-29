// ===== NAV PAGE ROUTING =====
function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) target.classList.add('active');
  document.querySelectorAll('[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  // Nav clicks
  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(el.dataset.page);
    });
  });

  // Mobile toggle
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));

  // Scroll shrink navbar
  window.addEventListener('scroll', () => {
    document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
  });

  // Filter tabs
  document.querySelectorAll('.ftabs').forEach(group => {
    group.querySelectorAll('.ftab').forEach(tab => {
      tab.addEventListener('click', function () {
        group.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        filterProperties(this.dataset.filter);
      });
    });
  });

  navigateTo('home');
});

function filterProperties(type) {
  document.querySelectorAll('.prop-card[data-type]').forEach(card => {
    const show = !type || type === 'all' || card.dataset.type === type;
    card.style.display = show ? '' : 'none';
    if (show) { card.style.animation = 'fadeIn 0.4s ease'; }
  });
}

function submitContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');
  const orig = btn.textContent;
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#4a9070';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; e.target.reset(); }, 3000);
}

function submitNewsletter(e) {
  e.preventDefault();
  const inp = e.target.querySelector('input');
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Subscribed!';
  inp.value = '';
  setTimeout(() => { btn.textContent = 'Subscribe'; }, 3000);
}