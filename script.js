const yearEl = document.getElementById('year');
const feedbackEl = document.getElementById('formFeedback');
const form = document.getElementById('contactForm');
const buyButtons = document.querySelectorAll('[data-buy]');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (form && feedbackEl) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = (formData.get('name') || '').toString().trim();

    feedbackEl.textContent = name
      ? `Thanks, ${name}! We received your message.`
      : 'Thanks! We received your message.';

    form.reset();
  });
}

buyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.getAttribute('data-buy') || 'item';
    alert(`${product} added to cart (demo).`);
  });
});
