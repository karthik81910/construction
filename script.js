const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = form.querySelector('.form-message');
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const project = form.elements.project.value;
  const details = form.elements.message.value.trim() || 'No additional details provided.';
  const subject = `Project enquiry - ${project}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Project type: ${project}`,
    '',
    'Project details:',
    details
  ].join('\n');

  message.textContent = 'Your email app will open with the enquiry ready. Press Send there to deliver it.';
  window.location.href = `mailto:karthiksql1234@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const revealItems = document.querySelectorAll('.intro-grid, .proof-row, .section-head, .service-row, .project-card, .statement-inner, .contact-grid');
revealItems.forEach((item) => item.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
