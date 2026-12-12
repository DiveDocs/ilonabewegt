const references = document.querySelector('#referenzen');
const referenceStatus = references.querySelector('.reference-status');
const referenceList = references.querySelector('.reference-list');

function createReference(entry, index, observer) {
  const card = document.createElement('article');
  card.className = 'reference-card';

  if (entry.stars != null) {
    const rating = document.createElement('div');
    rating.className = 'reference-rating';
    rating.setAttribute('role', 'img');
    rating.setAttribute('aria-label', `${entry.stars} von 5 Sternen`);
    rating.textContent = '★'.repeat(entry.stars) + '☆'.repeat(5 - entry.stars);
    card.append(rating);
  }

  const quote = document.createElement('blockquote');
  quote.id = `reference-quote-${index}`;
  quote.className = 'reference-preview';
  quote.textContent = entry.text;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'reference-toggle';
  button.textContent = 'Mehr';
  button.hidden = true;
  button.setAttribute('aria-controls', quote.id);
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    const expanded = !quote.classList.toggle('reference-preview');
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Weniger' : 'Mehr';
  });

  card.append(quote, button);

  const author = entry.author?.trim() || entry.name?.trim();
  if (author || entry.date) {
    const meta = document.createElement('p');
    meta.className = 'reference-meta';
    if (author) meta.append(author);
    if (entry.date) {
      const date = document.createElement('time');
      date.dateTime = entry.date;
      date.textContent = new Intl.DateTimeFormat('de-DE', { timeZone: 'UTC' }).format(new Date(entry.date));
      if (author) meta.append(' · ');
      meta.append(date);
    }
    card.append(meta);
  }
  referenceList.append(card);
  observer.observe(quote);
}

async function loadReferences() {
  try {
    const response = await fetch('./assets/references.json');
    if (!response.ok) throw new Error('Referenzen konnten nicht geladen werden.');
    const entries = (await response.json()).filter(entry => entry
      && typeof entry.text === 'string' && entry.text.trim()
      && (entry.author == null || typeof entry.author === 'string')
      && (entry.name == null || typeof entry.name === 'string')
      && (entry.date == null || (typeof entry.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.date)
        && Number.isFinite(Date.parse(entry.date))))
      && (entry.stars == null || (Number.isInteger(entry.stars) && entry.stars >= 1 && entry.stars <= 5)));

    if (!entries.length) {
      referenceStatus.textContent = 'Noch keine Referenzen veröffentlicht.';
      return;
    }

    const observer = new ResizeObserver(changes => {
      for (const { target: quote } of changes) {
        if (quote.classList.contains('reference-preview')) {
          quote.nextElementSibling.hidden = quote.scrollHeight <= quote.clientHeight;
        }
      }
    });
    entries.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
    entries.forEach((entry, index) => createReference(entry, index, observer));
    referenceStatus.hidden = true;
  } catch {
    referenceStatus.textContent = 'Die Referenzen konnten nicht geladen werden.';
  }
}

loadReferences();
