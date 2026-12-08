// Marie Claire Paris Salon — Aliganj, Lucknow
// Small interactions: mobile navigation, reveal-on-scroll, date validation and WhatsApp booking.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navLinks.classList.toggle('open', !isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const dateInput = document.getElementById('bookingDate');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
dateInput.min = localToday;

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('appointmentForm');
const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const phone = String(data.get('phone')).replace(/\D/g, '');
  if (phone.length < 10 || phone.length > 13) {
    showToast('Please enter a valid phone number.');
    return;
  }

  const message = [
    'Hello Marie Claire Paris Salon, Aliganj!',
    '',
    'I would like to request an appointment:',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Preferred date: ${data.get('date')}`,
    `Preferred time: ${data.get('time')}`,
    `Service: ${data.get('service')}`,
    data.get('notes') ? `Notes: ${data.get('notes')}` : '',
    '',
    'Please let me know if this slot is available. Thank you!'
  ].filter(Boolean).join('\n');

  // This sends the filled request to WhatsApp; the salon must confirm the booking.
  const whatsappUrl = `https://wa.me/919140978812?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  showToast('Your WhatsApp appointment request is ready!');
});

// Add a small playful cursor sparkle on desktop without affecting clicks.
if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let lastSparkle = 0;
  document.addEventListener('pointermove', event => {
    const now = Date.now();
    if (now - lastSparkle < 140 || Math.random() > 0.24) return;
    lastSparkle = now;
    const sparkle = document.createElement('span');
    sparkle.className = 'cursor-sparkle';
    sparkle.textContent = Math.random() > 0.5 ? '✦' : '✧';
    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 700);
  });
}
