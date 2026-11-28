(() => {
  const body = document.body;
  const opening = document.getElementById('openingScreen');
  const video = document.getElementById('openingVideo');
  const start = document.getElementById('startOpening');
  const skip = document.getElementById('skipOpening');
  const copy = document.getElementById('openingCopy');
  const status = document.getElementById('openingStatus');
  const complete = document.getElementById('openingComplete');
  const invitation = document.getElementById('invitation');
  const modal = document.getElementById('rsvpModal');
  const form = document.getElementById('rsvpForm');
  const thanks = document.getElementById('rsvpThanks');
  const music = document.getElementById('invitationMusic');
  const musicToggle = document.getElementById('musicToggle');
  const templateId = body.dataset.template || 'petal';
  const storageKey = `opening-showcase:rsvp:${templateId}:v1`;

  let revealTimer = null;

  function revealInvitation() {
    if (!opening || !invitation || !invitation.hidden) return;
    if (video && !video.ended) video.pause();
    if (revealTimer) window.clearTimeout(revealTimer);
    opening.classList.add('opening-screen--closing');
    window.setTimeout(() => {
      opening.hidden = true;
      invitation.hidden = false;
      body.classList.add('is-open');
      window.scrollTo({ top: 0, behavior: 'auto' });
      observeSections();
    }, 380);
  }

  function startVideo() {
    if (!video) return;
    try {
      video.currentTime = 0;
      video.muted = true;
      video.play().then(() => {
        opening.classList.add('is-playing');
        if (status) status.textContent = 'The invitation is unfolding…';
      }).catch(() => {
        if (status) status.textContent = 'The animation could not start. Continue to view the invitation.';
      });
    } catch {
      if (status) status.textContent = 'Continue to view the invitation.';
    }
  }

  start?.addEventListener('click', startVideo);
  skip?.addEventListener('click', revealInvitation);
  video?.addEventListener('ended', () => {
    opening.classList.remove('is-playing');
    if (complete) complete.hidden = false;
    if (copy) copy.classList.add('opening-copy--finished');
    revealTimer = window.setTimeout(revealInvitation, 1050);
  });
  video?.addEventListener('error', () => {
    if (status) status.textContent = 'The video preview is unavailable. You can continue to the invitation.';
  });

  document.querySelector('[data-replay]')?.addEventListener('click', () => {
    if (music) music.pause();
    if (musicToggle) musicToggle.classList.remove('is-playing');
    invitation.hidden = true;
    opening.hidden = false;
    opening.classList.remove('opening-screen--closing', 'is-playing');
    if (copy) copy.classList.remove('opening-copy--finished');
    if (complete) complete.hidden = true;
    if (status) status.textContent = 'Tap to begin the reveal';
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (video) {
      video.pause();
      video.currentTime = 0;
      window.requestAnimationFrame(() => startVideo());
    }
  });

  function updateCountdown() {
    document.querySelectorAll('.countdown[data-date]').forEach((counter) => {
      const target = new Date(counter.dataset.date).getTime();
      const left = Math.max(0, target - Date.now());
      const units = {
        days: Math.floor(left / 86400000),
        hours: Math.floor((left % 86400000) / 3600000),
        minutes: Math.floor((left % 3600000) / 60000),
        seconds: Math.floor((left % 60000) / 1000),
      };
      Object.entries(units).forEach(([unit, value]) => {
        const node = counter.querySelector(`[data-unit="${unit}"]`);
        if (node) node.textContent = String(value).padStart(unit === 'days' ? 1 : 2, '0');
      });
    });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  function openRsvp() {
    if (!modal) return;
    modal.hidden = false;
    body.classList.add('modal-open');
    if (form?.hidden) form.hidden = false;
    if (thanks) thanks.hidden = true;
    window.setTimeout(() => modal.querySelector('input[name="guestName"]')?.focus(), 60);
  }
  function closeRsvp() {
    if (!modal) return;
    modal.hidden = true;
    body.classList.remove('modal-open');
  }
  document.querySelectorAll('[data-open-rsvp]').forEach((button) => button.addEventListener('click', openRsvp));
  document.querySelectorAll('[data-close-rsvp]').forEach((button) => button.addEventListener('click', closeRsvp));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) closeRsvp();
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const response = {
      guestName: String(values.get('guestName') || '').trim(),
      attendance: String(values.get('attendance') || 'yes'),
      guests: Number(values.get('guests') || 1),
      message: String(values.get('message') || '').trim(),
      submittedAt: new Date().toISOString(),
    };
    if (!response.guestName) return;
    try {
      const previous = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const submissions = Array.isArray(previous) ? previous : [];
      localStorage.setItem(storageKey, JSON.stringify([response, ...submissions]));
    } catch {
      // The preview still confirms the response if browser storage is unavailable.
    }
    form.hidden = true;
    if (thanks) {
      thanks.hidden = false;
      thanks.textContent = response.attendance === 'yes'
        ? `Thank you, ${response.guestName}. Your response has been saved in this preview.`
        : `Thank you, ${response.guestName}. We have saved your response in this preview.`;
    }
  });

  musicToggle?.addEventListener('click', async () => {
    if (!music) return;
    try {
      if (music.paused) {
        await music.play();
        musicToggle.classList.add('is-playing');
        musicToggle.setAttribute('aria-label', 'Pause invitation music');
      } else {
        music.pause();
        musicToggle.classList.remove('is-playing');
        musicToggle.setAttribute('aria-label', 'Play invitation music');
      }
    } catch {
      musicToggle.title = 'Music could not be played in this browser';
    }
  });

  function observeSections() {
    const elements = document.querySelectorAll('.paper-section, .countdown-section, .events-section, .sage-section, .gift-section, .rsvp-section, .design-footer, .story-card, .timeline article');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    elements.forEach((element) => observer.observe(element));
  }

  // Honour reduced-motion preferences, but auto-start muted portrait video when allowed.
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  if (prefersReducedMotion) {
    if (status) status.textContent = 'Animation reduced by your device settings. Tap to play the reveal.';
  } else if (video) {
    if (status) status.textContent = 'Preparing the portrait reveal…';
    const attemptAutoPlay = () => {
      if (opening?.hidden || !video.paused) return;
      startVideo();
    };
    if (video.readyState >= 2) {
      window.setTimeout(attemptAutoPlay, 120);
    } else {
      video.addEventListener('loadeddata', attemptAutoPlay, { once: true });
    }
  }
})();
