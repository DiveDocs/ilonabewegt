const motifTrack = document.querySelector('.motif-track');
const motifToggle = document.querySelector('.motif-toggle');

motifToggle.addEventListener('click', () => {
  const isPaused = motifTrack.classList.toggle('is-paused');
  motifTrack.style.animationPlayState = isPaused ? 'paused' : '';
  motifToggle.setAttribute('aria-label', isPaused ? 'Laufband fortsetzen' : 'Laufband pausieren');
  motifToggle.querySelector('span').textContent = isPaused ? 'Weiter' : 'Pause';
});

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
