// Meniu activ, interacțiuni și validare simplă pentru formular
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav a');
  links.forEach(l => {
    if (l.href === window.location.href) l.classList.add('active');
  });

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      const email = form.querySelector('input[type="email"]');
      if (!email.value.includes('@')) {
        e.preventDefault();
        alert('Te rugăm să introduci un email valid.');
      }
    });
  }
});
