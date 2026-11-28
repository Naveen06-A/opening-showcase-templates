(() => {
  
    const FILMS = {
      doors: {
          src: 'media/opening-doors.mp4',
          backdrop: 'media/backdrop-doors.jpg',
          scene: 'doors'
      },
      curtain: {
          src: 'media/opening-curtain.mp4',
          backdrop: 'media/backdrop-curtain.jpg',
          scene: 'curtain'
      },
      courtyard: {
          src: 'media/opening-courtyard.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'doors'
      },
      stage: {
          src: 'media/opening-stage.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'curtain'
      },
      burst: {
          src: 'media/opening-burst.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'doors'
      },
      champagne_cork_pop: {
          src: 'media/opening-champagne_cork_pop.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'doors'
      },
      curtains_theatre: {
          src: 'media/opening-curtains_theatre.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'curtain'
      },
      french_stamp_and_envelope: {
          src: 'media/opening-french_stamp_and_envelope.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'doors'
      },
      ivory: {
          src: 'media/opening-ivory.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'doors'
      },
      palace: {
          src: 'media/opening-palace.mp4',
          cut: 6,
          lead: 0.9,
          scene: 'doors'
      },
      roses_blooming: {
          src: 'media/opening-roses_blooming.mp4',
          cut: 5,
          lead: 0.9,
          scene: 'doors'
      }
  };
  const OPENINGS = Object.keys(FILMS);
  const TIMINGS = {
    doors: { press: 420, reveal: 1300, fade: 2500 },
    curtain: { press: 380, reveal: 1500, fade: 2800 }
  };
  const BURST_COLORS = {
    doors: ['#fff6dc', '#f3d9a0', '#e8c27a'],
    curtain: ['#ffe9a8', '#f2c75c', '#d9a43c']
  };
  const WEDDING_DATE = new Date('2027-02-14T18:00:00+05:30');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const body = document.body;
  const opening = document.getElementById('opening');
  const chips = [...document.querySelectorAll('.preview-chip')];
  const replayBtn = document.getElementById('btnReplay');
  const revealEls = [...document.querySelectorAll('.reveal')];
  const film = document.getElementById('film');
  const heroBackdrop = document.getElementById('heroBackdrop');
  const embedded = new URLSearchParams(window.location.search).get('embed') === '1';
  if (new URLSearchParams(window.location.search).get('view') === 'single') body.classList.add('is-single');
  film.addEventListener('error', () => setFilmMode(false));
  if (embedded) {
    body.classList.add('is-embed');
    document.documentElement.classList.add('is-embed');
  }

  const hintText = opening.querySelector('.hint__text');
  const hintBar = opening.querySelector('.hint__bar');
  const AUTO_START_DELAY = 500;
  const DATA_WAIT_LIMIT = 1500;
  const blobCache = new Map();
  let loadController = null;
  let loadToken = 0;

  let current = pickInitialOpening();
  let timers = [];
  let busy = false;

  function pickInitialOpening() {
    const requested = new URLSearchParams(window.location.search).get('opening');
    return OPENINGS.includes(requested) ? requested : 'doors';
  }

  let lastState = 'ready';

  function notify(state) {
    lastState = state;
    if (embedded && window.parent !== window) {
      window.parent.postMessage({ type: 'atelier:state', state, opening: current }, window.location.origin);
    }
  }

  function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function syncChips() {
    chips.forEach(chip => {
      const active = chip.dataset.opening === current;
      chip.setAttribute('aria-checked', String(active));
      if (active) {
        const group = chip.parentElement;
        group.scrollTo({ left: chip.offsetLeft - (group.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' });
      }
    });
  }

  function resetOpening() {
    clearTimers();
    busy = false;
    opening.classList.add('no-anim');
    opening.classList.remove('is-pressing', 'is-opening', 'is-done');
    opening.hidden = false;
    opening.dataset.opening = current;
    opening.dataset.scene = FILMS[current].scene;
    body.classList.remove('is-open');
    body.classList.add('is-locked');
    window.scrollTo(0, 0);
    revealEls.forEach(el => el.classList.remove('is-visible'));
    Particles.stopAmbient();
    prepareFilm();
    void opening.offsetWidth;
    requestAnimationFrame(() => opening.classList.remove('no-anim'));
    notify('ready');
  }

  function setFilmMode(on) {
    const { backdrop } = FILMS[current];
    opening.classList.toggle('is-film', on);
    body.classList.toggle('has-backdrop', on && Boolean(backdrop));
    if (on && backdrop && heroBackdrop.getAttribute('src') !== backdrop) {
      heroBackdrop.src = backdrop;
    }
  }

  function setLoaderState(state, fraction) {
    opening.classList.toggle('is-loading', state === 'loading');
    opening.classList.toggle('is-indeterminate', state === 'loading' && fraction == null);
    opening.classList.toggle('is-ready', state === 'ready');
    opening.classList.toggle('needs-tap', state === 'tap');
    if (state === 'loading') {
      const pct = fraction == null ? null : Math.min(100, Math.round(fraction * 100));
      hintBar.style.strokeDashoffset = String(100 - (pct == null ? 28 : pct));
      hintText.textContent = pct == null ? 'Loading…' : `Loading ${pct}%`;
    } else if (state === 'tap') {
      hintText.textContent = 'Tap to open';
    }
  }

  function loadFilm(src, onProgress) {
    if (blobCache.has(src)) return Promise.resolve(blobCache.get(src));
    if (loadController) loadController.abort();
    const controller = new AbortController();
    loadController = controller;
    return fetch(src, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`Video request failed (${res.status})`);
        const total = Number(res.headers.get('Content-Length')) || 0;
        onProgress(total ? 0 : null);
        if (!res.body || !res.body.getReader) return res.blob();
        const reader = res.body.getReader();
        const chunks = [];
        let received = 0;
        const pump = () => reader.read().then(({ done, value }) => {
          if (done) return new Blob(chunks, { type: 'video/mp4' });
          chunks.push(value);
          received += value.length;
          onProgress(total ? received / total : null);
          return pump();
        });
        return pump();
      })
      .then(blob => {
        const url = URL.createObjectURL(blob.type === 'video/mp4' ? blob : new Blob([blob], { type: 'video/mp4' }));
        blobCache.set(src, url);
        if (loadController === controller) loadController = null;
        return url;
      });
  }

  function waitForData() {
    if (film.readyState >= 2) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(done, DATA_WAIT_LIMIT);
      function cleanup() {
        clearTimeout(timer);
        film.removeEventListener('loadeddata', done);
        film.removeEventListener('error', fail);
      }
      function done() {
        cleanup();
        resolve();
      }
      function fail() {
        cleanup();
        reject(new Error('Video could not be decoded'));
      }
      film.addEventListener('loadeddata', done);
      film.addEventListener('error', fail);
    });
  }

  function autoStart(token) {
    setLoaderState('ready');
    later(() => {
      if (token === loadToken) openInvitation();
    }, AUTO_START_DELAY);
  }

  function prepareFilm() {
    film.onended = null;
    film.ontimeupdate = null;
    film.pause();
    const { src } = FILMS[current];
    const token = ++loadToken;
    if (reducedMotion.matches) {
      setFilmMode(false);
      setLoaderState('tap');
      return;
    }
    setFilmMode(true);
    film.muted = true;
    film.playsInline = true;
    if (film.dataset.film === src && blobCache.has(src) && !film.error) {
      if (film.readyState > 0) film.currentTime = 0;
      autoStart(token);
      return;
    }
    film.dataset.film = '';
    film.removeAttribute('src');
    film.load();
    film.poster = src.replace('/opening-', '/poster-').replace(/\.mp4$/, '.jpg');
    setLoaderState('loading', blobCache.has(src) ? 1 : 0);
    loadFilm(src, fraction => {
      if (token === loadToken) setLoaderState('loading', fraction);
    })
      .then(url => {
        if (token !== loadToken) return null;
        film.dataset.film = src;
        film.src = url;
        film.load();
        return waitForData();
      })
      .then(() => {
        if (token === loadToken) autoStart(token);
      })
      .catch(err => {
        if (token !== loadToken || err.name === 'AbortError') return;
        film.dataset.film = '';
        setFilmMode(false);
        setLoaderState('tap');
      });
  }

  function finishOpening() {
    clearTimers();
    body.classList.add('is-open');
    if (!reducedMotion.matches) Particles.startAmbient();
    opening.classList.add('is-done');
    body.classList.remove('is-locked');
    later(() => {
      opening.hidden = true;
      film.pause();
      busy = false;
      notify('open');
    }, 1000);
  }

  function startPlayback() {
    film.muted = true;
    film.playsInline = true;
    if (film.readyState > 0 && film.currentTime > 0.05) film.currentTime = 0;
    return film.play().catch(err => {
      if (film.error || err.name === 'NotSupportedError') throw err;
      return new Promise(resolve => setTimeout(resolve, 80)).then(() => film.play());
    });
  }

  function playFilm() {
    if (reducedMotion.matches || film.error) return Promise.reject(new Error('film unavailable'));
    const { cut = Infinity, lead = 0, scene } = FILMS[current];
    return startPlayback().then(() => {
      setLoaderState(null);
      if (!navigator.userActivation || navigator.userActivation.hasBeenActive) Sound.chime(scene);
      opening.classList.add('is-pressing', 'is-opening');
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        finishOpening();
      };
      film.ontimeupdate = () => {
        const end = Math.min(film.duration || cut, cut);
        if (film.currentTime >= end - lead) finish();
      };
      film.onended = finish;
    });
  }

  function openInvitation() {
    if (busy || opening.classList.contains('is-loading')) return;
    busy = true;
    notify('playing');

    if (opening.classList.contains('is-film')) {
      playFilm().catch(err => {
        if (err && err.name === 'NotAllowedError') {
          busy = false;
          setLoaderState('tap');
          notify('ready');
          return;
        }
        setFilmMode(false);
        void opening.offsetWidth;
        runCssOpening(FILMS[current].scene);
      });
      return;
    }

    runCssOpening(FILMS[current].scene);
  }

  function runCssOpening(style) {
    busy = true;
    setLoaderState(null);
    const t = reducedMotion.matches ? { press: 0, reveal: 0, fade: 30 } : TIMINGS[style];
    Sound.chime(style);
    opening.classList.add('is-pressing');

    later(() => {
      opening.classList.add('is-opening');
      if (!reducedMotion.matches) Particles.burst(BURST_COLORS[style]);
    }, t.press);

    later(() => {
      body.classList.add('is-open');
      if (!reducedMotion.matches) Particles.startAmbient();
    }, t.press + t.reveal);

    later(() => {
      opening.classList.add('is-done');
      body.classList.remove('is-locked');
    }, t.press + t.fade);

    later(() => {
      opening.hidden = true;
      busy = false;
      notify('open');
    }, t.press + t.fade + 1000);
  }

  function setOpening(name) {
    if (!OPENINGS.includes(name)) return;
    current = name;
    syncChips();
    const url = new URL(window.location.href);
    url.searchParams.set('opening', name);
    history.replaceState(null, '', url);
    resetOpening();
  }

  const Sound = {
    ctx: null,
    chime(style) {
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const ctx = this.ctx;
        if (ctx.state === 'suspended') ctx.resume();
        const now = ctx.currentTime;
        const notes = style === 'curtain' ? [523.25, 659.25, 783.99, 1046.5] : [783.99, 987.77, 1174.66, 1567.98];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          const start = now + 0.12 + i * 0.13;
          gain.gain.setValueAtTime(0, start);
          gain.gain.linearRampToValueAtTime(0.07, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.8);
          osc.connect(gain).connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 1.9);
        });
        this.whoosh(ctx, now + 0.3);
      } catch (err) {
        this.ctx = null;
      }
    },
    whoosh(ctx, start) {
      const length = Math.floor(ctx.sampleRate * 1.6);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      src.buffer = buffer;
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, start);
      filter.frequency.linearRampToValueAtTime(1400, start + 0.7);
      filter.frequency.linearRampToValueAtTime(300, start + 1.5);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.05, start + 0.5);
      gain.gain.linearRampToValueAtTime(0, start + 1.5);
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(start);
      src.stop(start + 1.6);
    }
  };

  const Particles = {
    canvas: document.getElementById('particles'),
    ctx: null,
    width: 0,
    height: 0,
    dust: [],
    petals: [],
    ambient: false,
    raf: 0,
    last: 0,

    init() {
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          cancelAnimationFrame(this.raf);
          this.raf = 0;
        } else {
          this.kick();
        }
      });
    },

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = rect.width;
      this.height = rect.height;
      this.canvas.width = Math.round(rect.width * dpr);
      this.canvas.height = Math.round(rect.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },

    burst(colors) {
      const cx = this.width / 2;
      const cy = this.height / 2;
      for (let i = 0; i < 90; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 60 + Math.random() * 260;
        this.dust.push({
          x: cx + (Math.random() - 0.5) * 30,
          y: cy + (Math.random() - 0.5) * 30,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 80,
          r: 0.8 + Math.random() * 2.2,
          life: 0,
          max: 1.4 + Math.random() * 1.4,
          color: colors[i % colors.length],
          twinkle: Math.random() * Math.PI * 2
        });
      }
      this.kick();
    },

    makePetal(fromTop) {
      const palette = ['#f3cfc6', '#f7e0d8', '#fdf1e7', '#eec2b8'];
      return {
        x: Math.random() * this.width,
        y: fromTop ? -20 - Math.random() * this.height * 0.6 : Math.random() * this.height,
        size: 7 + Math.random() * 7,
        speed: 22 + Math.random() * 26,
        sway: 18 + Math.random() * 26,
        phase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 2.2,
        angle: Math.random() * Math.PI * 2,
        flip: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)]
      };
    },

    startAmbient() {
      this.ambient = true;
      if (!this.petals.length) {
        const count = this.width < 400 ? 14 : 18;
        for (let i = 0; i < count; i++) this.petals.push(this.makePetal(true));
      }
      this.kick();
    },

    stopAmbient() {
      this.ambient = false;
      this.petals = [];
      this.dust = [];
      if (this.ctx) this.ctx.clearRect(0, 0, this.width, this.height);
    },

    kick() {
      if (this.raf || document.hidden) return;
      this.last = performance.now();
      this.raf = requestAnimationFrame(now => this.frame(now));
    },

    frame(now) {
      const dt = Math.min((now - this.last) / 1000, 0.05);
      this.last = now;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      this.dust = this.dust.filter(p => (p.life += dt) < p.max);
      this.dust.forEach(p => {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 60 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const fade = 1 - p.life / p.max;
        const glow = 0.6 + 0.4 * Math.sin(p.twinkle + p.life * 12);
        ctx.globalAlpha = fade * glow;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      if (this.ambient) {
        this.petals.forEach((p, i) => {
          p.y += p.speed * dt;
          p.phase += dt;
          p.angle += p.spin * dt;
          p.flip += dt * 2.4;
          const x = p.x + Math.sin(p.phase) * p.sway;
          if (p.y > this.height + 30) this.petals[i] = this.makePetal(true);
          ctx.save();
          ctx.globalAlpha = 0.85;
          ctx.translate(x, p.y);
          ctx.rotate(p.angle);
          ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.flip)));
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.7, p.size * 0.7, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
          ctx.fill();
          ctx.globalAlpha = 0.25;
          ctx.strokeStyle = '#c98b80';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.7);
          ctx.lineTo(0, p.size * 0.7);
          ctx.stroke();
          ctx.restore();
        });
      }
      ctx.globalAlpha = 1;

      if (this.dust.length || this.ambient) {
        this.raf = requestAnimationFrame(t => this.frame(t));
      } else {
        this.raf = 0;
        ctx.clearRect(0, 0, this.width, this.height);
      }
    }
  };

  function startCountdown() {
    const fields = {};
    document.querySelectorAll('#countdown [data-unit]').forEach(el => {
      fields[el.dataset.unit] = el;
    });
    const tick = () => {
      const diff = Math.max(0, WEDDING_DATE - Date.now());
      const secs = Math.floor(diff / 1000);
      fields.days.textContent = Math.floor(secs / 86400);
      fields.hours.textContent = String(Math.floor((secs % 86400) / 3600)).padStart(2, '0');
      fields.mins.textContent = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
      fields.secs.textContent = String(secs % 60).padStart(2, '0');
    };
    tick();
    setInterval(tick, 1000);
  }

  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && body.classList.contains('is-open')) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => observer.observe(el));
    window.addEventListener('scroll', () => {
      if (!body.classList.contains('is-open')) return;
      revealEls.forEach(el => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight - 40) {
          el.classList.add('is-visible');
        }
      });
    }, { passive: true });
  }

  function bindRsvp() {
    const form = document.getElementById('rsvpForm');
    const thanks = document.getElementById('rsvpThanks');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const attending = new FormData(form).get('attending') === 'yes';
      thanks.textContent = attending
        ? 'Thank you! We can’t wait to celebrate with you.'
        : 'Thank you for letting us know. You will be missed.';
      form.hidden = true;
      thanks.hidden = false;
      if (attending && !reducedMotion.matches) Particles.burst(['#f3cfc6', '#f3d9a0', '#ffffff']);
    });
  }

  opening.addEventListener('click', openInvitation);
  opening.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openInvitation();
    }
  });
  chips.forEach(chip => chip.addEventListener('click', () => setOpening(chip.dataset.opening)));
  replayBtn.addEventListener('click', resetOpening);
  window.addEventListener('message', event => {
    if (event.origin !== window.location.origin || !event.data) return;
    const { type, opening: name } = event.data;
    if (type === 'atelier:set') setOpening(name);
    if (type === 'atelier:hello') notify(lastState);
    if (type === 'atelier:replay') resetOpening();
    if (type === 'atelier:play' && !opening.hidden) openInvitation();
  });

  Particles.init();
  syncChips();
  resetOpening();
  startCountdown();
  observeReveals();
  bindRsvp();
})();
