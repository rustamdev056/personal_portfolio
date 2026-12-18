const EMAIL = 'rustamfarooq056@gmail.com';

// 1. Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// 2. Highlight the nav link of the section in view
const links = [...navLinks.querySelectorAll('a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// 3. Project filter tabs: show cards whose data-category matches the chosen tab
const tabs = document.querySelectorAll('.tab');
const projects = document.querySelectorAll('.project');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;
    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-pressed', active);
    });
    projects.forEach(p => {
      p.hidden = filter !== 'all' && p.dataset.category !== filter;
    });
  });
});

// 4. Copy email button (falls back to selecting the text if clipboard is blocked)
const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyStatus.textContent = 'Email copied to clipboard.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('email-text'));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    copyStatus.textContent = 'Copy blocked by the browser. The email is selected, press Ctrl+C.';
  }
});

// 5. Contact form: validate, then open the visitor's email app (mailto fallback).
// A static site has no server, so mailto is the simplest honest approach.
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = ['name', 'email', 'message'].map(id => form.elements[id]);
  let valid = true;

  fields.forEach(f => {
    const ok = f.value.trim() !== '' && (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    formStatus.textContent = 'Please fill in your name, a valid email and a message.';
    return;
  }

  const [name, email, message] = fields.map(f => f.value.trim());
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
  formStatus.textContent = 'Opening your email app. If nothing opens, email me at ' + EMAIL + '.';
  window.location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;
});

// 6. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
