/* AuroraSync Reviews - Interactions and Data */

// Featured reviews (static data)
const featuredReviews = [
  {
    id: 'nebula-drift',
    title: 'Nebula Drift',
    genre: 'Sci‑Fi • Adventure',
    rating: 5,
    poster: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop',
    text:
      'An odyssey of color and gravity — the AI notes its cosmic choreography with breathless precision, where silence between stars becomes the loudest narrative.'
  },
  {
    id: 'quantum-shadows',
    title: 'Quantum Shadows',
    genre: 'Tech‑Thriller',
    rating: 4,
    poster: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=1200&auto=format&fit=crop',
    text:
      'A slick, recursive mystery where cause and effect play chess. The cinematography pulses like a heartbeat — cold neon, warm secrets.'
  },
  {
    id: 'arctic-skies-s1',
    title: 'Arctic Skies: Series I',
    genre: 'Drama • Limited Series',
    rating: 5,
    poster: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    text:
      'Human fragility under endless twilight. Performances glaze with honesty, while the score drifts like aurora in slow motion.'
  }
];

// Utilities
const qs = (sel, el = document) => el.querySelector(sel);
const qsa = (sel, el = document) => [...el.querySelectorAll(sel)];

function setThemeIcons(theme) {
  const sun = qs('#iconSun');
  const moon = qs('#iconMoon');
  if (!sun || !moon) return;
  sun.classList.toggle('hidden', theme !== 'light');
  moon.classList.toggle('hidden', theme !== 'dark');
}

function initTheme() {
  try {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const current = stored || (prefersDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', current === 'dark');
    setThemeIcons(current);
  } catch (_) {}
}

function toggleTheme() {
  try {
    const isDark = document.documentElement.classList.toggle('dark');
    const next = isDark ? 'dark' : 'light';
    localStorage.setItem('theme', next);
    setThemeIcons(next);
  } catch (_) {}
}

function createStarRating(rating) {
  const frag = document.createDocumentFragment();
  for (let i = 1; i <= 5; i++) {
    const span = document.createElement('span');
    span.className = 'star';
    span.innerHTML = i <= rating ? '★' : '<span style="opacity:.3">★</span>';
    frag.appendChild(span);
  }
  return frag;
}

function cardTemplate({ id, title, genre, poster, rating, text }) {
  const card = document.createElement('article');
  card.className = 'group overflow-hidden rounded-2xl border border-white/15 bg-white/10 dark:bg-slate-900/30 backdrop-blur hover:bg-white/15 transition-colors';
  card.setAttribute('data-id', id);
  card.innerHTML = `
    <div class="relative">
      <img src="${poster}" alt="${title} poster" class="h-56 w-full object-cover opacity-95 transition will-change-transform group-hover:scale-[1.02]"/>
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0"></div>
      <div class="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-xs backdrop-blur border border-white/20">
        <span class="inline-block h-1.5 w-1.5 rounded-full bg-aurora-indigo"></span>
        ${genre}
      </div>
    </div>
    <div class="p-4">
      <div class="flex items-start justify-between gap-3">
        <h3 class="text-base font-semibold">${title}</h3>
        <button class="shareBtn inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/10 px-2 py-1 text-xs hover:bg-white/20" aria-label="Share ${title}">
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98"/><path d="M15.41 6.51L8.59 10.49"/></svg>
          Share
        </button>
      </div>
      <div class="mt-1 flex items-center gap-1 text-amber-400 text-sm" data-stars></div>
      <p class="mt-2 line-clamp-3 text-sm text-slate-300">${text}</p>
      <div class="mt-4">
        <button class="viewBtn inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm hover:bg-white/20">Read more</button>
      </div>
    </div>
  `;
  const starsEl = qs('[data-stars]', card);
  starsEl.appendChild(createStarRating(rating));
  return card;
}

function renderFeatured() {
  const grid = qs('#reviewsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  featuredReviews.forEach((r) => grid.appendChild(cardTemplate(r)));
}

function shuffleFeatured() {
  for (let i = featuredReviews.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [featuredReviews[i], featuredReviews[j]] = [featuredReviews[j], featuredReviews[i]];
  }
  renderFeatured();
}

function initModal() {
  const modal = qs('#reviewModal');
  const modalClose = qs('#modalClose');
  if (!modal || !modalClose) return;

  modalClose.addEventListener('click', () => {
    modal.classList.add('hidden');
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
}

function openModalById(id) {
  const item = featuredReviews.find((r) => r.id === id);
  if (!item) return;
  qs('#modalPoster').src = item.poster;
  qs('#modalPoster').alt = `${item.title} poster`;
  qs('#modalTitle').textContent = item.title;
  qs('#modalGenre').textContent = item.genre;
  const ratingEl = qs('#modalRating');
  ratingEl.innerHTML = '';
  ratingEl.appendChild(createStarRating(item.rating));
  qs('#modalText').textContent = item.text;
  qs('#reviewModal').classList.remove('hidden');

  const shareBtn = qs('#modalShare');
  shareBtn.onclick = () => shareContent({
    title: `Review • ${item.title}`,
    text: `${item.text}`,
    url: window.location.href.replace(/#.*$/, '')
  });
}

function initCardInteractions() {
  const grid = qs('#reviewsGrid');
  if (!grid) return;

  grid.addEventListener('click', (e) => {
    const share = e.target.closest('.shareBtn');
    if (share) {
      e.stopPropagation();
      const card = e.target.closest('article');
      const id = card?.getAttribute('data-id');
      const item = featuredReviews.find((r) => r.id === id);
      if (item) shareContent({ title: `Review • ${item.title}`, text: item.text, url: window.location.href });
      return;
    }

    const view = e.target.closest('.viewBtn');
    if (view) {
      const card = e.target.closest('article');
      const id = card?.getAttribute('data-id');
      if (id) openModalById(id);
      return;
    }

    const card = e.target.closest('article');
    if (card) {
      const id = card.getAttribute('data-id');
      if (id) openModalById(id);
    }
  });
}

function shareContent({ title, text, url }) {
  if (navigator.share) {
    navigator.share({ title, text, url }).catch(() => {});
  } else {
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'noopener');
  }
}

function attachFormHandler(formId, statusId, submitBtnId) {
  const form = qs(formId);
  const status = qs(statusId);
  const submitBtn = qs(submitBtnId);
  if (!form || !status || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';

    const endpoint = form.getAttribute('action') || 'https://formspree.io/f/xqayvajw';
    const formData = new FormData(form);

    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-60', 'cursor-not-allowed');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        status.textContent = '✅ Thank you! Your message has been sent successfully.';
        form.reset();
      } else {
        const data = await res.json().catch(() => ({}));
        const err = data.errors?.map((e) => e.message).join(', ') || 'Something went wrong. Please try again later.';
        status.textContent = `❌ ${err}`;
      }
    } catch (error) {
      status.textContent = '❌ Network error. Please check your connection and try again.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-60', 'cursor-not-allowed');
    }
  });
}

function smoothAnchorScroll() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

function initYear() {
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if (el) el.textContent = y;
}

function removeEmailJSIfPresent() {
  // Safety: remove any residual EmailJS script tags if someone embeds them later
  qsa('script[src*="emailjs"], script[data-emailjs]').forEach((s) => s.remove());
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setThemeIcons(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  const toggle = qs('#themeToggle');
  if (toggle) toggle.addEventListener('click', toggleTheme);

  renderFeatured();
  initCardInteractions();
  initModal();

  const shuffle = qs('#shuffleReviews');
  if (shuffle) shuffle.addEventListener('click', shuffleFeatured);

  attachFormHandler('#reviewForm', '#reviewFormStatus', '#reviewSubmit');
  attachFormHandler('#contactForm', '#contactFormStatus', '#contactSubmit');

  smoothAnchorScroll();
  initYear();
  removeEmailJSIfPresent();
});
