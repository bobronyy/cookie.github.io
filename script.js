document.getElementById('year').textContent = new Date().getFullYear();

const toggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

const copyBtn = document.getElementById('copyBtn');
const toast = document.getElementById('toast');
copyBtn.addEventListener('click', async () => {
  const text = '@stealercookieguard';
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
  }
  copyBtn.classList.add('copied');
  copyBtn.querySelector('span').textContent = 'Скопировано';
  toast.classList.add('show');
  setTimeout(() => {
    copyBtn.classList.remove('copied');
    copyBtn.querySelector('span').textContent = 'Скопировать';
    toast.classList.remove('show');
  }, 1800);
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

const counters = document.querySelectorAll('.stat-value');
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();
    const isPercent = target === 99;
    const isHours = target === 24;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = Math.floor(target * eased);
      let display = value.toLocaleString('ru-RU');
      if (isPercent && p === 1) display = '99.9%';
      else if (isPercent) display = value + '%';
      else if (isHours) display = value + '/7';
      else if (target >= 1000 && p === 1) display = (target / 1000) + 'K+';
      el.textContent = display;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    counterIO.unobserve(el);
  });
}, { threshold: 0.4 });
counters.forEach((c) => counterIO.observe(c));
