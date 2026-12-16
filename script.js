const siteHeader = document.querySelector('.site-header');
function updateScrollPadding() {
  document.documentElement.style.setProperty('--sticky-height', siteHeader.offsetHeight + 'px');
}

updateScrollPadding();
new ResizeObserver(updateScrollPadding).observe(siteHeader);

const contactForm = document.querySelector('.contact-form');
const contactEmail = document.querySelector('#contact-email');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(contactForm);
  const lines = [
    `Name: ${values.get('name')}`,
    `Mobilnummer: ${values.get('mobile')}`,
    `E-Mail: ${values.get('email')}`,
  ];
  const interests = values.get('interests').trim();
  if (interests) lines.push('', `Trainingsinteressen: ${interests}`);
  const subject = encodeURIComponent('Anfrage zum Personal Coaching');
  const body = encodeURIComponent(lines.join('\r\n'));
  window.location.href = `${contactEmail.href}?subject=${subject}&body=${body}`;
});
contactForm.querySelector('button').disabled = false;
