const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#quote-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = `Scaffolding quote request — ${data.get('postcode')}`;
  const body = [
    'Hello City Scaffolding Scotland Ltd,',
    '',
    'I would like to request a scaffolding quote.',
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone') || 'Not provided'}`,
    `Email: ${data.get('email')}`,
    `Project postcode: ${data.get('postcode')}`,
    `Property type: ${data.get('property')}`,
    `Work planned: ${data.get('work')}`,
    '',
    'Project details:',
    data.get('details'),
    '',
    'I can attach photos of the property to this email before sending.',
    '',
    'Thank you.'
  ].join('\n');

  window.location.href = `mailto:info@cityscaffglasgow.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
