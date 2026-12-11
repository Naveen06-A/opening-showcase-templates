(() => {
  const OPENINGS = [
    { id: 'doors' },
    { id: 'curtain' },
    { id: 'courtyard' },
    { id: 'stage' },
    { id: 'burst' },
    { id: 'champagne_cork_pop' },
    { id: 'curtains_theatre' },
    { id: 'french_stamp_and_envelope' },
    { id: 'ivory' },
    { id: 'palace' },
    { id: 'roses_blooming' },
    { id: 'petal-atelier', opening: false },
    { id: 'gilded-keepsake', opening: false },
    { id: 'emerald-iris', opening: false },
    { id: 'dove-dispatch', opening: false },
    { id: 'lilac-lumiere', opening: false },
    { id: 'aqua-bloom', opening: false },
    { id: 'velvet-solitaire', opening: false },
    { id: 'arcana-of-two', opening: false },
    { id: 'azure-horizon', opening: false },
    { id: 'chateau-gates', opening: false },
    { id: 'harmonia-sonata', opening: false },
    { id: 'lumiere-cinema', opening: false },
    { id: 'grand-overture', opening: false },
    { id: 'lantern-lotus', opening: false },
    { id: 'riad-zellige', opening: false },
    { id: 'sahara-solstice', opening: false },
    { id: 'sugar-atelier-cake-factory', opening: false },
    { id: 'retro-mixtape-vinyl-party', opening: false },
    { id: 'cosmic-orbit-galaxy-bash', opening: false },
    { id: 'jungle-safari-expedition', opening: false },
    { id: 'voyage-of-us-paper-boat', opening: false },
    { id: 'stained-heart-cathedral-prism', opening: false },
    { id: 'blueprint-horizon', opening: false },
    { id: 'crimson-seal-chronicle', opening: false },
    { id: 'golden-tassel-commencement', opening: false },
    { id: 'white-coat-ascent', opening: false }
  ];

  const grid = document.getElementById('grid');
  if (!grid) return;

  const openingIds = new Map(OPENINGS.map(item => [item.id, item]));
  const prefetched = new Set();

  function prefetch(id) {
    if (prefetched.has(id)) return;
    const item = openingIds.get(id);
    if (!item || item.opening === false) return;

    prefetched.add(id);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = new URL(`./invite/media/opening-${id}.mp4`, document.baseURI).href;
    document.head.append(link);
  }

  grid.querySelectorAll('a.card[data-opening]').forEach(anchor => {
    const item = openingIds.get(anchor.dataset.opening);
    if (!item) return;

    if (item.opening !== false) {
      ['pointerenter', 'pointerdown', 'focus'].forEach(type => {
        anchor.addEventListener(type, () => prefetch(item.id), { passive: true });
      });
    }

    anchor.addEventListener('click', () => anchor.classList.add('is-opening'));
  });

  window.addEventListener('pageshow', () => {
    grid.querySelectorAll('.card.is-opening').forEach(card => card.classList.remove('is-opening'));
  });
})();