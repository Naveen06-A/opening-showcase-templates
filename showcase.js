(() => {
  const OPENINGS = [
    { id: 'doors', name: 'Palace Doors', tag: 'Full screen' },
    { id: 'curtain', name: 'Royal Curtain', tag: 'Full screen' },
    { id: 'courtyard', name: 'Courtyard', tag: 'Cinematic' },
    { id: 'stage', name: 'Flower Stage', tag: 'Cinematic' },
    { id: 'burst', name: 'Golden Burst', tag: 'Cinematic' },
    { id: 'champagne_cork_pop', name: 'Champagne Celebration', tag: 'Celebration' },
    { id: 'curtains_theatre', name: 'Theatre Curtains', tag: 'Cinematic' },
    { id: 'french_stamp_and_envelope', name: 'French Envelope', tag: 'Classic' },
    { id: 'ivory', name: 'Ivory Doors', tag: 'Classic' },
    { id: 'palace', name: 'Royal Palace', tag: 'Cinematic' },
    { id: 'roses_blooming', name: 'Blooming Roses', tag: 'Floral' },
    { id: 'petal-atelier', name: 'Petal Atelier', tag: 'Origami Bloom', href: 'petal-atelier/', opening: false },
    { id: 'gilded-keepsake', name: 'Gilded Keepsake', tag: 'Secret Folio', href: 'gilded-keepsake/', opening: false }
  ];

  const grid = document.getElementById('grid');
  const prefetched = new Set();

  function prefetch(id) {
    if (prefetched.has(id)) return;
    prefetched.add(id);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = `invite/media/opening-${id}.mp4`;
    document.head.append(link);
  }

  function card(item, index) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'card';
    a.href = item.href || `invite/index.html?opening=${encodeURIComponent(item.id)}&view=single`;
    a.setAttribute('aria-label', `Preview ${item.name}`);

    const img = document.createElement('img');
    img.className = 'card__img';
    img.src = `assets/thumb-${item.id}.jpg`;
    img.alt = '';
    img.width = 480;
    img.height = 853;
    img.decoding = 'async';
    img.loading = index < 4 ? 'eager' : 'lazy';

    const play = document.createElement('span');
    play.className = 'card__play';
    play.setAttribute('aria-hidden', 'true');
    play.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>';

    const text = document.createElement('span');
    text.className = 'card__text';
    const name = document.createElement('span');
    name.className = 'card__name';
    name.textContent = item.name;
    const tag = document.createElement('span');
    tag.className = 'card__tag';
    tag.textContent = item.tag;
    text.append(name, tag);

    a.append(img, play, text);
    if (item.opening !== false) {
      ['pointerenter', 'pointerdown', 'focus'].forEach(type => a.addEventListener(type, () => prefetch(item.id), { passive: true }));
    }
    a.addEventListener('click', () => a.classList.add('is-opening'));
    li.append(a);
    return li;
  }

  grid.append(...OPENINGS.map(card));
  window.addEventListener('pageshow', () => {
    grid.querySelectorAll('.card.is-opening').forEach(el => el.classList.remove('is-opening'));
  });
})();
