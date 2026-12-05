(() => {
  const { CATEGORIES, BOOKS } = window.BOOKSFLY_DATA;
  const Covers = window.BooksFlyCovers;
  const Exporter = window.BooksFlyExport;

  const STORAGE_KEY = 'booksfly_offline_v1';
  const bookById = new Map(BOOKS.map((b) => [b.id, b]));
  const catById = new Map(CATEGORIES.map((c) => [c.id, c]));

  // Persistent state
  const state = {
    favourites: [],
    bookmarks: [],
    history: [],
    scope: { type: 'all', value: null, label: 'Random' },
    order: 'insight', // 'insight' | 'book' | 'seq'
    tone: 'tinted',   // 'tinted' | 'oled' | 'paper'
    font: 'standard', // 'compact' | 'standard' | 'large'
    zen: false,
    sfx: true
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.favourites)) state.favourites = saved.favourites;
      if (Array.isArray(saved.bookmarks)) state.bookmarks = saved.bookmarks;
      if (Array.isArray(saved.history)) state.history = saved.history;
      if (saved.order) state.order = saved.order;
      if (saved.tone) state.tone = saved.tone;
      if (saved.font) state.font = saved.font;
      if (typeof saved.sfx === 'boolean') state.sfx = saved.sfx;
    } catch (_) {
      // Ignore corrupt storage
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        favourites: state.favourites,
        bookmarks: state.bookmarks,
        history: state.history.slice(0, 250),
        order: state.order,
        tone: state.tone,
        font: state.font,
        sfx: state.sfx
      }));
    } catch (_) {
      // Storage quota fallback
    }
  }

  // DOM references
  const feedEl = document.getElementById('feed');
  const insightBadgeEl = document.getElementById('insight-badge');
  const progressFillEl = document.getElementById('progress-fill');
  const swipeHintEl = document.getElementById('swipe-hint');
  const toastEl = document.getElementById('toast');

  const btnCat = document.getElementById('btn-cat');
  const btnBooks = document.getElementById('btn-books');
  const btnInsight = document.getElementById('btn-insight');
  const btnOpts = document.getElementById('btn-opts');
  const btnLike = document.getElementById('btn-like');
  const btnSearch = document.getElementById('btn-search');
  const btnDraw = document.getElementById('btn-draw');
  const btnShare = document.getElementById('btn-share');
  const btnZen = document.getElementById('btn-zen');

  const optsMenu = document.getElementById('opts-menu');
  const shareMenu = document.getElementById('share-menu');

  // Dial DOM
  const dialOverlay = document.getElementById('dial-overlay');
  const dialDiscWrap = document.getElementById('dial-disc-wrap');
  const dialTicks = document.getElementById('dial-ticks');
  const dialNeedle = document.getElementById('dial-needle');
  const dialHubLabel = document.getElementById('dial-hub-label');
  const dialPreviewCover = document.getElementById('dial-preview-cover');
  const dialPreviewKicker = document.getElementById('dial-preview-kicker');
  const dialPreviewTitle = document.getElementById('dial-preview-title');
  const dialPreviewSub = document.getElementById('dial-preview-sub');
  const dialListHeading = document.getElementById('dial-list-heading');
  const dialList = document.getElementById('dial-list');
  const dialClose = document.getElementById('dial-close');

  // Library DOM
  const libraryModal = document.getElementById('library-modal');
  const libClose = document.getElementById('lib-close');
  const libSearch = document.getElementById('lib-search');
  const libSearchClear = document.getElementById('lib-search-clear');
  const libTopics = document.getElementById('lib-topics');
  const libContent = document.getElementById('lib-content');
  const cntBooks = document.getElementById('cnt-books');
  const cntFavs = document.getElementById('cnt-favs');
  const cntSaved = document.getElementById('cnt-saved');
  const cntHistory = document.getElementById('cnt-history');

  // Quantum Draw DOM
  const drawModal = document.getElementById('draw-modal');
  const drawStars = document.getElementById('draw-stars');
  const drawTotalVols = document.getElementById('draw-total-vols');
  const drawSfxToggle = document.getElementById('draw-sfx-toggle');
  const drawClose = document.getElementById('draw-close');
  const drawOrbit = document.getElementById('draw-orbit');
  const drawCoverSlot = document.getElementById('draw-cover-slot');
  const drawRank = document.getElementById('draw-rank');
  const drawTitle = document.getElementById('draw-title');
  const drawAuthor = document.getElementById('draw-author');
  const drawQuote = document.getElementById('draw-quote');
  const drawLaunch = document.getElementById('draw-launch');
  const drawOpenBook = document.getElementById('draw-open-book');

  // Info modal DOM
  const infoModal = document.getElementById('info-modal');
  const infoTitle = document.getElementById('info-title');
  const infoBody = document.getElementById('info-body');
  const infoClose = document.getElementById('info-close');

  // Runtime feed state
  let feedItems = [];
  let activeIndex = 0;
  let observer = null;
  let toastTimer = null;
  let historyTimer = null;
  let hintDismissed = false;

  // Library state
  let activeLibTab = 'books';
  let activeLibTopic = 'all';

  // Dial state
  let dialMode = null; // 'cat' | 'books' | 'insight'
  let dialItems = [];
  let dialIdx = 0;
  let dialDragging = false;

  // Draw state
  let drawnBook = null;
  let isWarping = false;
  let starAnimId = null;
  let starWarpFactor = 1;
  let audioCtx = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatYear(y) {
    return y < 0 ? `${Math.abs(y)} BCE` : String(y);
  }

  function insightKey(bookId, idx) {
    return `${bookId}:${idx}`;
  }

  function getScopeBooks() {
    if (state.scope.type === 'topic' && state.scope.value && state.scope.value !== 'all') {
      return BOOKS.filter((b) => b.topics.includes(state.scope.value));
    }
    if (state.scope.type === 'author' && state.scope.value) {
      return BOOKS.filter((b) => b.author === state.scope.value);
    }
    if (state.scope.type === 'book' && state.scope.value) {
      const b = bookById.get(state.scope.value);
      return b ? [b] : BOOKS;
    }
    return BOOKS;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQueue(startBookId = null, startInsightIdx = 0) {
    if (state.scope.type === 'favs') {
      const favEntries = state.favourites
        .map((k) => {
          const [bid, idxStr] = k.split(':');
          const b = bookById.get(bid);
          const idx = Number(idxStr);
          if (!b || !b.insights[idx]) return null;
          return { bookId: bid, insightIdx: idx };
        })
        .filter(Boolean);
      if (favEntries.length) {
        if (startBookId !== null) {
          const pos = favEntries.findIndex((e) => e.bookId === startBookId && e.insightIdx === startInsightIdx);
          if (pos > 0) return [...favEntries.slice(pos), ...favEntries.slice(0, pos)];
        }
        return favEntries;
      }
      state.scope = { type: 'all', value: null, label: 'Random' };
    }

    const books = getScopeBooks();
    const result = [];

    if (state.scope.type === 'book' || state.order === 'seq') {
      const orderedBooks = startBookId
        ? [bookById.get(startBookId), ...books.filter((b) => b.id !== startBookId)].filter(Boolean)
        : books;
      orderedBooks.forEach((book, bIdx) => {
        const start = bIdx === 0 ? startInsightIdx : 0;
        for (let i = start; i < book.insights.length; i++) {
          result.push({ bookId: book.id, insightIdx: i });
        }
        if (bIdx === 0 && start > 0) {
          for (let i = 0; i < start; i++) {
            result.push({ bookId: book.id, insightIdx: i });
          }
        }
      });
      return result;
    }

    if (state.order === 'book') {
      const shuffledBooks = shuffle(books);
      if (startBookId) {
        const chosen = bookById.get(startBookId);
        if (chosen) {
          const filtered = shuffledBooks.filter((b) => b.id !== startBookId);
          shuffledBooks.length = 0;
          shuffledBooks.push(chosen, ...filtered);
        }
      }
      shuffledBooks.forEach((book, bIdx) => {
        const start = bIdx === 0 ? startInsightIdx : 0;
        for (let i = start; i < book.insights.length; i++) {
          result.push({ bookId: book.id, insightIdx: i });
        }
      });
      return result;
    }

    // Default: 'insight' (random insight order across active books)
    const pool = [];
    for (const book of books) {
      for (let i = 0; i < book.insights.length; i++) {
        pool.push({ bookId: book.id, insightIdx: i });
      }
    }
    const mixed = shuffle(pool);
    if (startBookId) {
      const targetPos = mixed.findIndex((e) => e.bookId === startBookId && e.insightIdx === startInsightIdx);
      if (targetPos > 0) {
        const [first] = mixed.splice(targetPos, 1);
        mixed.unshift(first);
      } else if (targetPos === -1) {
        mixed.unshift({ bookId: startBookId, insightIdx: startInsightIdx });
      }
    }
    return mixed;
  }

  function currentScopePillLabel() {
    if (state.scope.type === 'all') {
      return state.order === 'seq' ? 'All Books' : 'Random';
    }
    if (state.scope.type === 'topic') {
      const cat = catById.get(state.scope.value);
      return cat ? cat.short : 'Topic';
    }
    if (state.scope.type === 'book') return 'This Book';
    if (state.scope.type === 'author') return 'Author';
    if (state.scope.type === 'favs') return 'Favourites';
    return 'Random';
  }

  function createPosterCard(entry, index) {
    const book = bookById.get(entry.bookId);
    const insight = book.insights[entry.insightIdx];
    const isBookmarked = state.bookmarks.includes(book.id);

    const card = document.createElement('article');
    card.className = 'poster-card';
    card.style.setProperty('--h', book.hue);
    card.dataset.index = String(index);
    card.dataset.bookId = book.id;
    card.dataset.insightIdx = String(entry.insightIdx);

    const topicButtons = book.topics
      .map((tid) => {
        const cat = catById.get(tid);
        if (!cat) return '';
        return `<button type="button" class="topic-pill" data-topic="${tid}">${escapeHtml(cat.name)}</button>`;
      })
      .join('');

    card.innerHTML = `
      <header class="card-header">
        <div class="card-meta-left">
          <button type="button" class="cover-btn" data-action="open-library" title="Open offline library" aria-label="Open library">
            ${Covers.renderCoverSVG(book)}
          </button>
          <div class="meta-text">
            <button type="button" class="book-title-btn" data-action="focus-book" title="Read all insights from this book">${escapeHtml(book.title)}</button>
            <div class="meta-sub">
              <button type="button" class="author-btn" data-action="filter-author" title="Show books by ${escapeHtml(book.author)}">${escapeHtml(book.author)}</button>
              <span>· ${formatYear(book.year)}</span>
              <span>· #${entry.insightIdx + 1}</span>
              <span>· Top #${book.rank}</span>
            </div>
            <div class="topic-pills">${topicButtons}</div>
          </div>
        </div>
        <div class="card-meta-right">
          <button type="button" class="scope-pill" data-action="scope-click" title="Change category or browse scope">
            <span>${escapeHtml(currentScopePillLabel())}</span>
            <span>▾</span>
          </button>
          <button type="button" class="bookmark-btn ${isBookmarked ? 'active' : ''}" data-action="toggle-bookmark" title="Bookmark this book" aria-label="Bookmark this book" aria-pressed="${isBookmarked}">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
              <path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z"></path>
            </svg>
          </button>
        </div>
      </header>

      <div class="poster-body">
        <span class="quote-mark" aria-hidden="true">“</span>
        <h1 class="quote-headline">${escapeHtml(insight.q)}</h1>
        <p class="quote-why">${escapeHtml(insight.w)}</p>
        <cite class="quote-cite">
          <span class="cite-rule" aria-hidden="true"></span>
          <span>${escapeHtml(book.title)}</span>
        </cite>
      </div>

      <div class="card-spacer" aria-hidden="true"></div>
    `;

    card.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) {
        closePopovers();
        return;
      }
      const topic = btn.dataset.topic;
      if (topic) {
        setScope('topic', topic);
        return;
      }
      const action = btn.dataset.action;
      if (action === 'open-library') {
        openLibrary('books');
      } else if (action === 'focus-book') {
        setScope('book', book.id, entry.insightIdx);
      } else if (action === 'filter-author') {
        setScope('author', book.author);
      } else if (action === 'scope-click') {
        if (state.scope.type !== 'all') {
          setScope('all', null);
        } else {
          openDial('cat');
        }
      } else if (action === 'toggle-bookmark') {
        toggleBookmark(book.id);
      }
    });

    return card;
  }

  let renderedCount = 0;
  const BATCH_SIZE = 16;

  function renderMoreCards() {
    const end = Math.min(renderedCount + BATCH_SIZE, feedItems.length);
    if (end <= renderedCount) return;
    const frag = document.createDocumentFragment();
    for (let i = renderedCount; i < end; i++) {
      const card = createPosterCard(feedItems[i], i);
      frag.appendChild(card);
      if (observer) observer.observe(card);
    }
    feedEl.appendChild(frag);
    renderedCount = end;
  }

  function rebuildFeed(startBookId = null, startInsightIdx = 0) {
    feedItems = buildQueue(startBookId, startInsightIdx);
    activeIndex = 0;
    renderedCount = 0;
    feedEl.innerHTML = '';

    if (observer) observer.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number(entry.target.dataset.index);
            if (!Number.isNaN(idx)) {
              onActiveCardChanged(idx);
            }
          }
        }
      },
      { root: feedEl, threshold: 0.65 }
    );

    renderMoreCards();
    feedEl.scrollTo({ top: 0, behavior: 'instant' });
    onActiveCardChanged(0);
  }

  function getActiveEntry() {
    return feedItems[activeIndex] || feedItems[0];
  }

  function onActiveCardChanged(idx) {
    activeIndex = idx;
    const entry = getActiveEntry();
    if (!entry) return;
    const book = bookById.get(entry.bookId);
    if (!book) return;

    if (idx > 0 && !hintDismissed) {
      hintDismissed = true;
      swipeHintEl.classList.add('fade');
    }

    if (idx >= renderedCount - 4 && renderedCount < feedItems.length) {
      renderMoreCards();
    }

    // Update floating rails & progress hairline
    insightBadgeEl.textContent = String(entry.insightIdx + 1);
    const pct = ((entry.insightIdx + 1) / book.insights.length) * 100;
    progressFillEl.style.width = `${pct}%`;

    const key = insightKey(book.id, entry.insightIdx);
    const liked = state.favourites.includes(key);
    btnLike.classList.toggle('liked', liked);
    btnLike.setAttribute('aria-pressed', String(liked));

    // Tint mobile browser chrome subtly
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = state.tone === 'paper' ? '#f2eadc' : `hsl(${book.hue}, 38%, 9%)`;
    }

    // Log reading history after brief settle
    clearTimeout(historyTimer);
    historyTimer = setTimeout(() => logHistory(key), 700);
  }

  function logHistory(key) {
    const now = Date.now();
    const prev = state.history[0];
    if (prev && prev.key === key && now - prev.ts < 60000) return;
    state.history = [{ key, ts: now }, ...state.history.filter((h) => h.key !== key)].slice(0, 250);
    saveState();
  }

  function setScope(type, value, startInsightIdx = 0) {
    if (type === 'all') {
      state.scope = { type: 'all', value: null, label: 'Random' };
      showToast(`Browsing all ${BOOKS.length} books`);
      rebuildFeed();
      return;
    }
    if (type === 'topic') {
      const cat = catById.get(value);
      state.scope = { type: 'topic', value, label: cat ? cat.short : 'Topic' };
      showToast(`Topic: ${cat ? cat.name : value}`);
      rebuildFeed();
      return;
    }
    if (type === 'book') {
      const book = bookById.get(value);
      if (!book) return;
      state.scope = { type: 'book', value: book.id, label: book.title };
      showToast(`Reading ${book.title}`);
      rebuildFeed(book.id, startInsightIdx);
      return;
    }
    if (type === 'author') {
      state.scope = { type: 'author', value, label: value };
      showToast(`Author: ${value}`);
      rebuildFeed();
      return;
    }
    if (type === 'favs') {
      if (!state.favourites.length) {
        showToast('No favourite insights saved yet');
        return;
      }
      state.scope = { type: 'favs', value: null, label: 'Favourites' };
      showToast('Browsing your favourites');
      rebuildFeed(value, startInsightIdx);
    }
  }

  function toggleLike() {
    const entry = getActiveEntry();
    if (!entry) return;
    const key = insightKey(entry.bookId, entry.insightIdx);
    const exists = state.favourites.includes(key);
    if (exists) {
      state.favourites = state.favourites.filter((k) => k !== key);
      showToast('Removed from favourites');
    } else {
      state.favourites = [key, ...state.favourites];
      showToast('Saved to favourites');
    }
    saveState();
    const liked = !exists;
    btnLike.classList.toggle('liked', liked);
    btnLike.setAttribute('aria-pressed', String(liked));
  }

  function toggleBookmark(bookId) {
    const exists = state.bookmarks.includes(bookId);
    if (exists) {
      state.bookmarks = state.bookmarks.filter((id) => id !== bookId);
      showToast('Removed book bookmark');
    } else {
      state.bookmarks = [bookId, ...state.bookmarks];
      const book = bookById.get(bookId);
      showToast(`Bookmarked ${book ? book.title : 'book'}`);
    }
    saveState();
    document.querySelectorAll(`.poster-card[data-book-id="${bookId}"] .bookmark-btn`).forEach((el) => {
      el.classList.toggle('active', !exists);
      el.setAttribute('aria-pressed', String(!exists));
    });
  }

  function scrollByCards(delta) {
    const target = Math.max(0, Math.min(feedItems.length - 1, activeIndex + delta));
    if (target >= renderedCount - 2 && renderedCount < feedItems.length) {
      renderMoreCards();
    }
    const card = feedEl.children[target];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function jumpToAdjacentBook(delta) {
    const entry = getActiveEntry();
    if (!entry) return;
    const books = getScopeBooks();
    if (books.length <= 1) {
      scrollByCards(delta);
      return;
    }
    const curPos = Math.max(0, books.findIndex((b) => b.id === entry.bookId));
    const nextBook = books[(curPos + delta + books.length) % books.length];
    rebuildFeed(nextBook.id, 0);
    showToast(nextBook.title);
  }

  // Popovers & Display Preferences
  function applyDisplayPrefs() {
    document.body.dataset.tone = state.tone;
    document.body.dataset.font = state.font;
    document.body.classList.toggle('zen', state.zen);
    btnZen.setAttribute('aria-pressed', String(state.zen));

    document.querySelectorAll('#order-group .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.order === state.order);
    });
    document.querySelectorAll('#tone-group .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tone === state.tone);
    });
    document.querySelectorAll('#font-group .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.font === state.font);
    });
  }

  function closePopovers() {
    optsMenu.classList.add('hidden');
    shareMenu.classList.add('hidden');
  }

  // 180-degree Half-Disc Radial Dial
  function renderDialTicks(count) {
    const ticks = Math.min(count, 48);
    let markup = '';
    const cx = 20;
    const cy = 240;
    const rOuter = 172;
    const rInner = 160;
    for (let i = 0; i < ticks; i++) {
      const ratio = ticks === 1 ? 0.5 : i / (ticks - 1);
      const deg = -78 + ratio * 156;
      const rad = (deg * Math.PI) / 180;
      const x1 = cx + Math.cos(rad) * rInner;
      const y1 = cy + Math.sin(rad) * rInner;
      const x2 = cx + Math.cos(rad) * rOuter;
      const y2 = cy + Math.sin(rad) * rOuter;
      markup += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(255,255,255,0.28)" stroke-width="1.4" stroke-linecap="round"/>`;
    }
    dialTicks.innerHTML = markup;
  }

  function openDial(mode) {
    closePopovers();
    dialMode = mode;
    const entry = getActiveEntry();
    const curBook = entry ? bookById.get(entry.bookId) : BOOKS[0];

    if (mode === 'cat') {
      dialHubLabel.textContent = 'CAT';
      dialListHeading.textContent = `Categories (${CATEGORIES.length})`;
      dialItems = CATEGORIES.map((c) => {
        const count = c.id === 'all' ? BOOKS.length : BOOKS.filter((b) => b.topics.includes(c.id)).length;
        return {
          id: c.id,
          kicker: `Category · ${count} books`,
          title: c.name,
          sub: `${count * 10} offline insights ready`,
          meta: `${count} vols`,
          coverBook: null
        };
      });
      const currentCatId = state.scope.type === 'topic' ? state.scope.value : 'all';
      dialIdx = Math.max(0, dialItems.findIndex((x) => x.id === currentCatId));
    } else if (mode === 'books') {
      const books = state.scope.type === 'topic' ? getScopeBooks() : BOOKS;
      dialHubLabel.textContent = 'BOOK';
      dialListHeading.textContent = `Books (${books.length})`;
      dialItems = books.map((b) => ({
        id: b.id,
        kicker: `Top #${b.rank} · ${formatYear(b.year)}`,
        title: b.title,
        sub: `${b.author} · ${b.insights.length} insights`,
        meta: `#${b.rank}`,
        coverBook: b
      }));
      dialIdx = Math.max(0, dialItems.findIndex((x) => x.id === curBook.id));
    } else {
      dialHubLabel.textContent = `#${curBook.insights.length}`;
      dialListHeading.textContent = `${curBook.title} (1–${curBook.insights.length})`;
      dialItems = curBook.insights.map((ins, i) => ({
        id: i,
        kicker: `Insight #${i + 1} of ${curBook.insights.length} · ${curBook.title}`,
        title: ins.q,
        sub: ins.w,
        meta: `#${i + 1}`,
        coverBook: curBook
      }));
      dialIdx = entry ? entry.insightIdx : 0;
    }

    renderDialTicks(dialItems.length);
    dialList.innerHTML = dialItems
      .map(
        (item, idx) => `
        <button type="button" class="dial-item" data-didx="${idx}">
          <span>${escapeHtml(dialMode === 'insight' ? `#${idx + 1} ${item.title}` : item.title)}</span>
          <span class="dial-item-meta">${escapeHtml(item.meta)}</span>
        </button>`
      )
      .join('');

    dialOverlay.classList.remove('hidden');
    updateDialHighlight(dialIdx, true);
  }

  function updateDialHighlight(idx, scrollList = false) {
    if (!dialItems.length) return;
    dialIdx = Math.max(0, Math.min(dialItems.length - 1, idx));
    const item = dialItems[dialIdx];
    const ratio = dialItems.length === 1 ? 0.5 : dialIdx / (dialItems.length - 1);
    const angle = -78 + ratio * 156;
    dialNeedle.style.transform = `rotate(${angle.toFixed(1)}deg)`;

    dialPreviewKicker.textContent = `${item.kicker} · ${dialIdx + 1}/${dialItems.length}`;
    dialPreviewTitle.textContent = item.title;
    dialPreviewSub.textContent = item.sub;

    if (item.coverBook) {
      dialPreviewCover.innerHTML = Covers.renderCoverSVG(item.coverBook);
      dialPreviewCover.classList.remove('hidden');
    } else {
      dialPreviewCover.classList.add('hidden');
    }

    dialList.querySelectorAll('.dial-item').forEach((el, i) => {
      const active = i === dialIdx;
      el.classList.toggle('active', active);
      if (active && scrollList) {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function commitDialSelection(idx = dialIdx) {
    const item = dialItems[idx];
    if (!item) return;
    const mode = dialMode;
    closeDial();
    if (mode === 'cat') {
      if (item.id === 'all') setScope('all', null);
      else setScope('topic', item.id);
    } else if (mode === 'books') {
      setScope('book', item.id, 0);
    } else if (mode === 'insight') {
      const entry = getActiveEntry();
      const bookId = entry ? entry.bookId : BOOKS[0].id;
      setScope('book', bookId, Number(item.id));
    }
  }

  function closeDial() {
    dialOverlay.classList.add('hidden');
    dialMode = null;
    dialDragging = false;
  }

  function pointerToDialIndex(clientX, clientY) {
    const rect = dialDiscWrap.getBoundingClientRect();
    const cx = rect.left;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(8, clientX - cx);
    const dy = clientY - cy;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    deg = Math.max(-78, Math.min(78, deg));
    const ratio = (deg + 78) / 156;
    return Math.round(ratio * (dialItems.length - 1));
  }

  dialDiscWrap.addEventListener('pointerdown', (e) => {
    dialDragging = true;
    dialDiscWrap.setPointerCapture(e.pointerId);
    updateDialHighlight(pointerToDialIndex(e.clientX, e.clientY), true);
  });

  dialDiscWrap.addEventListener('pointermove', (e) => {
    if (!dialDragging) return;
    updateDialHighlight(pointerToDialIndex(e.clientX, e.clientY), true);
  });

  dialDiscWrap.addEventListener('pointerup', (e) => {
    if (!dialDragging) return;
    dialDragging = false;
    try { dialDiscWrap.releasePointerCapture(e.pointerId); } catch (_) {}
    commitDialSelection(dialIdx);
  });

  dialDiscWrap.addEventListener('wheel', (e) => {
    e.preventDefault();
    const step = e.deltaY > 0 ? 1 : -1;
    updateDialHighlight(dialIdx + step, true);
  }, { passive: false });

  dialList.addEventListener('click', (e) => {
    const btn = e.target.closest('.dial-item');
    if (!btn) return;
    commitDialSelection(Number(btn.dataset.didx));
  });

  dialClose.addEventListener('click', closeDial);
  dialOverlay.addEventListener('click', (e) => {
    if (e.target === dialOverlay) closeDial();
  });

  // Library, Search, Favourites, Bookmarks, History
  function updateLibraryCounts() {
    cntBooks.textContent = String(BOOKS.length);
    cntFavs.textContent = String(state.favourites.length);
    cntSaved.textContent = String(state.bookmarks.length);
    cntHistory.textContent = String(state.history.length);
  }

  function openLibrary(tab = 'books', focusSearch = false) {
    closePopovers();
    activeLibTab = tab;
    updateLibraryCounts();
    renderLibraryTopics();
    document.querySelectorAll('.sheet-tabs .tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activeLibTab);
    });
    renderLibraryBody();
    libraryModal.classList.remove('hidden');
    if (focusSearch) {
      setTimeout(() => libSearch.focus(), 60);
    }
  }

  function closeLibrary() {
    libraryModal.classList.add('hidden');
  }

  function renderLibraryTopics() {
    libTopics.classList.toggle('hidden', activeLibTab !== 'books');
    libTopics.innerHTML = CATEGORIES.map(
      (c) => `<button type="button" class="topic-chip ${activeLibTopic === c.id ? 'active' : ''}" data-topic="${c.id}">${escapeHtml(c.name)}</button>`
    ).join('');
  }

  function renderLibraryBody() {
    const q = libSearch.value.trim().toLowerCase();
    libSearchClear.classList.toggle('hidden', !q);

    if (activeLibTab === 'books') {
      const filteredBooks = BOOKS.filter((b) => {
        const topicOk = activeLibTopic === 'all' || b.topics.includes(activeLibTopic);
        if (!topicOk) return false;
        if (!q) return true;
        return (
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.topics.some((t) => (catById.get(t)?.name || '').toLowerCase().includes(q))
        );
      });

      const matchingInsights = [];
      if (q.length >= 2) {
        for (const b of BOOKS) {
          if (activeLibTopic !== 'all' && !b.topics.includes(activeLibTopic)) continue;
          b.insights.forEach((ins, idx) => {
            if (ins.q.toLowerCase().includes(q) || ins.w.toLowerCase().includes(q)) {
              matchingInsights.push({ book: b, idx, ins });
            }
          });
        }
      }

      if (!filteredBooks.length && !matchingInsights.length) {
        libContent.innerHTML = `<div class="empty-state">No books or insights matched “${escapeHtml(libSearch.value.trim())}”.</div>`;
        return;
      }

      let html = '';
      if (filteredBooks.length) {
        html += `<div class="book-grid">${filteredBooks
          .map(
            (b) => `
            <button type="button" class="book-tile" data-open-book="${b.id}">
              <div class="book-tile-cover"><img src="${Covers.renderCoverDataURL(b)}" loading="lazy" alt="" /></div>
              <div class="book-tile-info">
                <div>
                  <div class="book-tile-title">${escapeHtml(b.title)}</div>
                  <div class="book-tile-author">${escapeHtml(b.author)}</div>
                </div>
                <div class="book-tile-foot">${formatYear(b.year)} · Top #${b.rank} · ${b.insights.length} cards</div>
              </div>
            </button>`
          )
          .join('')}</div>`;
      }

      if (matchingInsights.length) {
        html += `<div class="history-day">Matching Insights (${matchingInsights.length})</div>`;
        html += `<div class="insight-list">${matchingInsights
          .slice(0, 30)
          .map(
            ({ book, idx, ins }) => `
            <button type="button" class="insight-row" data-open-insight="${book.id}:${idx}">
              <div class="insight-row-q">${escapeHtml(ins.q)}</div>
              <div class="insight-row-meta">
                <span>${escapeHtml(book.title)} · ${escapeHtml(book.author)}</span>
                <span>#${idx + 1}</span>
              </div>
            </button>`
          )
          .join('')}</div>`;
      }
      libContent.innerHTML = html;
      return;
    }

    if (activeLibTab === 'favs') {
      const items = state.favourites
        .map((k) => {
          const [bid, iStr] = k.split(':');
          const b = bookById.get(bid);
          const idx = Number(iStr);
          if (!b || !b.insights[idx]) return null;
          return { book: b, idx, ins: b.insights[idx] };
        })
        .filter(Boolean)
        .filter(({ book, ins }) => !q || book.title.toLowerCase().includes(q) || ins.q.toLowerCase().includes(q));

      if (!items.length) {
        libContent.innerHTML = `<div class="empty-state">Tap the heart on any poster card to save your favourite insights offline.</div>`;
        return;
      }

      libContent.innerHTML = `<div class="insight-list">${items
        .map(
          ({ book, idx, ins }) => `
          <button type="button" class="insight-row" data-open-fav="${book.id}:${idx}">
            <div class="insight-row-q">${escapeHtml(ins.q)}</div>
            <div class="insight-row-meta">
              <span>${escapeHtml(book.title)} · ${escapeHtml(book.author)}</span>
              <span>#${idx + 1}</span>
            </div>
          </button>`
        )
        .join('')}</div>`;
      return;
    }

    if (activeLibTab === 'saved') {
      const books = state.bookmarks
        .map((id) => bookById.get(id))
        .filter(Boolean)
        .filter((b) => !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));

      if (!books.length) {
        libContent.innerHTML = `<div class="empty-state">Tap the bookmark button in the top-right corner of any card to keep a book here.</div>`;
        return;
      }

      libContent.innerHTML = `<div class="book-grid">${books
        .map(
          (b) => `
          <button type="button" class="book-tile" data-open-book="${b.id}">
            <div class="book-tile-cover"><img src="${Covers.renderCoverDataURL(b)}" loading="lazy" alt="" /></div>
            <div class="book-tile-info">
              <div>
                <div class="book-tile-title">${escapeHtml(b.title)}</div>
                <div class="book-tile-author">${escapeHtml(b.author)}</div>
              </div>
              <div class="book-tile-foot">${formatYear(b.year)} · Top #${b.rank}</div>
            </div>
          </button>`
        )
        .join('')}</div>`;
      return;
    }

    if (activeLibTab === 'history') {
      const entries = state.history
        .map((h) => {
          const [bid, iStr] = h.key.split(':');
          const b = bookById.get(bid);
          const idx = Number(iStr);
          if (!b || !b.insights[idx]) return null;
          return { book: b, idx, ins: b.insights[idx], ts: h.ts };
        })
        .filter(Boolean)
        .filter(({ book, ins }) => !q || book.title.toLowerCase().includes(q) || ins.q.toLowerCase().includes(q));

      if (!entries.length) {
        libContent.innerHTML = `<div class="empty-state">Insights you read will appear here automatically.</div>`;
        return;
      }

      const groups = new Map();
      const todayKey = new Date().toDateString();
      const yesterdayKey = new Date(Date.now() - 86400000).toDateString();

      for (const e of entries) {
        const d = new Date(e.ts);
        const ds = d.toDateString();
        const label = ds === todayKey ? 'Today' : ds === yesterdayKey ? 'Yesterday' : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
        if (!groups.has(label)) groups.set(label, []);
        groups.get(label).push(e);
      }

      let html = '';
      for (const [dayLabel, list] of groups.entries()) {
        html += `<div class="history-day">${escapeHtml(dayLabel)}</div>`;
        html += `<div class="insight-list">${list
          .map(
            ({ book, idx, ins }) => `
            <button type="button" class="insight-row" data-open-insight="${book.id}:${idx}">
              <div class="insight-row-q">${escapeHtml(ins.q)}</div>
              <div class="insight-row-meta">
                <span>${escapeHtml(book.title)} · ${escapeHtml(book.author)}</span>
                <span>#${idx + 1}</span>
              </div>
            </button>`
          )
          .join('')}</div>`;
      }
      libContent.innerHTML = html;
    }
  }

  libTopics.addEventListener('click', (e) => {
    const chip = e.target.closest('.topic-chip');
    if (!chip) return;
    activeLibTopic = chip.dataset.topic;
    renderLibraryTopics();
    renderLibraryBody();
  });

  document.querySelectorAll('.sheet-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLibTab = btn.dataset.tab;
      document.querySelectorAll('.sheet-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderLibraryTopics();
      renderLibraryBody();
    });
  });

  libSearch.addEventListener('input', renderLibraryBody);
  libSearchClear.addEventListener('click', () => {
    libSearch.value = '';
    renderLibraryBody();
    libSearch.focus();
  });

  libContent.addEventListener('click', (e) => {
    const bookBtn = e.target.closest('[data-open-book]');
    if (bookBtn) {
      const bid = bookBtn.dataset.openBook;
      closeLibrary();
      setScope('book', bid, 0);
      return;
    }
    const insBtn = e.target.closest('[data-open-insight]');
    if (insBtn) {
      const [bid, iStr] = insBtn.dataset.openInsight.split(':');
      closeLibrary();
      setScope('book', bid, Number(iStr));
      return;
    }
    const favBtn = e.target.closest('[data-open-fav]');
    if (favBtn) {
      const [bid, iStr] = favBtn.dataset.openFav.split(':');
      closeLibrary();
      setScope('favs', bid, Number(iStr));
    }
  });

  libClose.addEventListener('click', closeLibrary);
  libraryModal.addEventListener('click', (e) => {
    if (e.target === libraryModal) closeLibrary();
  });

  // Quantum Draw Sci-Fi Book Picker
  function playWarpTone(kind) {
    if (!state.sfx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (kind === 'warp') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.9);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
        osc.start(now);
        osc.stop(now + 1.1);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.52);
      }
    } catch (_) {}
  }

  function startStarfield() {
    const ctx = drawStars.getContext('2d');
    let w = (drawStars.width = window.innerWidth);
    let h = (drawStars.height = window.innerHeight);
    const stars = Array.from({ length: 120 }, () => ({
      x: (Math.random() - 0.5) * w,
      y: (Math.random() - 0.5) * h,
      z: Math.random() * w
    }));

    function frame() {
      ctx.fillStyle = 'rgba(4, 10, 14, 0.38)';
      ctx.fillRect(0, 0, w, h);
      const speed = 4 * starWarpFactor;
      for (const s of stars) {
        s.z -= speed;
        if (s.z <= 2) {
          s.x = (Math.random() - 0.5) * w;
          s.y = (Math.random() - 0.5) * h;
          s.z = w;
        }
        const px = (s.x / s.z) * w + w / 2;
        const py = (s.y / s.z) * h + h / 2;
        const size = Math.max(0.8, (1 - s.z / w) * 3.2);
        ctx.fillStyle = starWarpFactor > 3 ? '#f4dc46' : '#a8e9f5';
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
      starAnimId = requestAnimationFrame(frame);
    }
    frame();
  }

  function populateOrbitCovers() {
    const sample = shuffle(BOOKS).slice(0, 8);
    const radius = Math.min(window.innerWidth * 0.36, 185);
    drawOrbit.innerHTML = sample
      .map((b, i) => {
        const angle = (i / sample.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return `<div class="orbit-card" style="transform: translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(angle * 18).toFixed(1)}deg)">${Covers.renderCoverSVG(b)}</div>`;
      })
      .join('');
  }

  function openQuantumDraw() {
    closePopovers();
    drawTotalVols.textContent = String(BOOKS.length);
    drawSfxToggle.textContent = state.sfx ? 'SFX On' : 'SFX Off';
    drawSfxToggle.setAttribute('aria-pressed', String(state.sfx));
    drawnBook = null;
    drawOpenBook.classList.add('hidden');
    drawCoverSlot.innerHTML = '<span style="font-size:2rem;color:#f4dc46;">✦</span>';
    drawRank.textContent = 'QUANTUM ARCHIVE · HYPERDRIVE';
    drawTitle.textContent = 'Ready to draw a volume';
    drawAuthor.textContent = 'Tap Launch Warp to pull a random book from your offline vault.';
    drawQuote.textContent = '';
    populateOrbitCovers();
    drawModal.classList.remove('hidden');
    starWarpFactor = 1;
    if (starAnimId) cancelAnimationFrame(starAnimId);
    startStarfield();
  }

  function closeQuantumDraw() {
    drawModal.classList.add('hidden');
    drawModal.classList.remove('warping');
    isWarping = false;
    if (starAnimId) {
      cancelAnimationFrame(starAnimId);
      starAnimId = null;
    }
  }

  function launchWarp() {
    if (isWarping) return;
    isWarping = true;
    drawModal.classList.add('warping');
    drawOpenBook.classList.add('hidden');
    starWarpFactor = 9;
    playWarpTone('warp');

    let ticks = 0;
    const cycle = setInterval(() => {
      const pick = BOOKS[Math.floor(Math.random() * BOOKS.length)];
      drawCoverSlot.innerHTML = Covers.renderCoverSVG(pick);
      drawTitle.textContent = pick.title;
      drawAuthor.textContent = pick.author;
      drawRank.textContent = `SCANNING · TOP #${pick.rank}`;
      drawQuote.textContent = '';
      ticks++;
      if (ticks >= 14) {
        clearInterval(cycle);
        const winner = BOOKS[Math.floor(Math.random() * BOOKS.length)];
        drawnBook = winner;
        const teaser = winner.insights[Math.floor(Math.random() * winner.insights.length)];
        drawCoverSlot.innerHTML = Covers.renderCoverSVG(winner);
        drawRank.textContent = `LOCKED · TOP #${winner.rank} · ${formatYear(winner.year)}`;
        drawTitle.textContent = winner.title;
        drawAuthor.textContent = `${winner.author} · ${winner.insights.length} insights`;
        drawQuote.textContent = `“${teaser.q}”`;
        drawModal.classList.remove('warping');
        drawOpenBook.classList.remove('hidden');
        starWarpFactor = 1.2;
        isWarping = false;
        playWarpTone('arrive');
      }
    }, 80);
  }

  drawLaunch.addEventListener('click', launchWarp);
  drawOpenBook.addEventListener('click', () => {
    if (!drawnBook) return;
    const targetId = drawnBook.id;
    closeQuantumDraw();
    setScope('book', targetId, 0);
  });
  drawSfxToggle.addEventListener('click', () => {
    state.sfx = !state.sfx;
    drawSfxToggle.textContent = state.sfx ? 'SFX On' : 'SFX Off';
    drawSfxToggle.setAttribute('aria-pressed', String(state.sfx));
    saveState();
  });
  drawClose.addEventListener('click', closeQuantumDraw);

  // Info Modal (Phone Install Guide & Shortcuts)
  function openInstallGuide() {
    closePopovers();
    infoTitle.textContent = 'Install on Your Phone';
    infoBody.innerHTML = `
      <h3>iPhone (Safari)</h3>
      <ol>
        <li>Open this app URL in Safari on your iPhone.</li>
        <li>Tap the <strong>Share</strong> icon in the bottom toolbar.</li>
        <li>Choose <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.</li>
        <li>Open BooksFly from your home screen for full-screen offline reading.</li>
      </ol>
      <h3>Android (Chrome)</h3>
      <ol>
        <li>Open this app URL in Chrome on your Android phone.</li>
        <li>Tap the three-dot menu in the top-right corner.</li>
        <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
      </ol>
      <h3>Offline note</h3>
      <p>All ${BOOKS.length} books, ${BOOKS.reduce((sum, b) => sum + b.insights.length, 0).toLocaleString()} insights, and cover graphics live locally inside this app. Once opened over HTTPS or localhost, the service worker caches every file for aeroplane mode.</p>
    `;
    infoModal.classList.remove('hidden');
  }

  function openShortcutsGuide() {
    closePopovers();
    infoTitle.textContent = 'Keyboard Shortcuts';
    infoBody.innerHTML = `
      <div class="kbd-grid">
        <div class="kbd-row"><span>Next card</span><kbd>↓ / J</kbd></div>
        <div class="kbd-row"><span>Previous card</span><kbd>↑ / K</kbd></div>
        <div class="kbd-row"><span>Next book</span><kbd>→ / L</kbd></div>
        <div class="kbd-row"><span>Previous book</span><kbd>← / H</kbd></div>
        <div class="kbd-row"><span>Category dial</span><kbd>C</kbd></div>
        <div class="kbd-row"><span>Books dial</span><kbd>B</kbd></div>
        <div class="kbd-row"><span>Insight dial</span><kbd>N</kbd></div>
        <div class="kbd-row"><span>Favourite</span><kbd>F</kbd></div>
        <div class="kbd-row"><span>Bookmark book</span><kbd>M</kbd></div>
        <div class="kbd-row"><span>Search library</span><kbd>/</kbd></div>
        <div class="kbd-row"><span>Quantum Draw</span><kbd>D</kbd></div>
        <div class="kbd-row"><span>Zen mode</span><kbd>Z</kbd></div>
      </div>
    `;
    infoModal.classList.remove('hidden');
  }

  infoClose.addEventListener('click', () => infoModal.classList.add('hidden'));
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) infoModal.classList.add('hidden');
  });

  // Rail Button Bindings
  btnCat.addEventListener('click', () => openDial('cat'));
  btnBooks.addEventListener('click', () => openDial('books'));
  btnInsight.addEventListener('click', () => openDial('insight'));
  btnOpts.addEventListener('click', (e) => {
    e.stopPropagation();
    shareMenu.classList.add('hidden');
    optsMenu.classList.toggle('hidden');
  });
  btnLike.addEventListener('click', toggleLike);
  btnSearch.addEventListener('click', () => openLibrary('books', true));
  btnDraw.addEventListener('click', openQuantumDraw);
  btnShare.addEventListener('click', (e) => {
    e.stopPropagation();
    optsMenu.classList.add('hidden');
    shareMenu.classList.toggle('hidden');
  });
  btnZen.addEventListener('click', () => {
    state.zen = !state.zen;
    closePopovers();
    applyDisplayPrefs();
    showToast(state.zen ? 'Zen mode on (press Z or Zen to exit)' : 'Zen mode off');
  });

  // Options menu controls
  document.getElementById('order-group').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    state.order = btn.dataset.order;
    saveState();
    applyDisplayPrefs();
    const cur = getActiveEntry();
    rebuildFeed(cur ? cur.bookId : null, cur ? cur.insightIdx : 0);
    showToast(`Order: ${btn.textContent}`);
  });

  document.getElementById('tone-group').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    state.tone = btn.dataset.tone;
    saveState();
    applyDisplayPrefs();
    onActiveCardChanged(activeIndex);
  });

  document.getElementById('font-group').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    state.font = btn.dataset.font;
    saveState();
    applyDisplayPrefs();
  });

  document.getElementById('btn-install-guide').addEventListener('click', openInstallGuide);
  document.getElementById('btn-shortcuts').addEventListener('click', openShortcutsGuide);

  // Share menu actions
  document.getElementById('act-save-png').addEventListener('click', async () => {
    closePopovers();
    const entry = getActiveEntry();
    if (!entry) return;
    const book = bookById.get(entry.bookId);
    showToast('Rendering poster PNG...');
    await Exporter.downloadPoster(book, entry.insightIdx, state.tone);
    showToast('Saved poster PNG');
  });

  document.getElementById('act-copy-quote').addEventListener('click', async () => {
    closePopovers();
    const entry = getActiveEntry();
    if (!entry) return;
    const book = bookById.get(entry.bookId);
    const ins = book.insights[entry.insightIdx];
    const text = `“${ins.q}”\n\n${ins.w}\n\n${book.title} (${book.author})`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Quote copied to clipboard');
    } catch (_) {
      showToast('Clipboard unavailable');
    }
  });

  document.getElementById('act-native-share').addEventListener('click', async () => {
    closePopovers();
    const entry = getActiveEntry();
    if (!entry) return;
    const book = bookById.get(entry.bookId);
    const ins = book.insights[entry.insightIdx];
    const text = `“${ins.q}”\n\n${ins.w}\n\n${book.title} (${book.author})`;
    if (navigator.share) {
      try {
        const blob = await Exporter.renderPosterBlob(book, entry.insightIdx, state.tone);
        const file = new File([blob], 'booksfly-card.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: book.title, text, files: [file] });
        } else {
          await navigator.share({ title: book.title, text });
        }
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied quote (device share unavailable here)');
    } catch (_) {
      showToast('Share unavailable on this browser');
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#opts-menu') && !e.target.closest('#btn-opts')) {
      optsMenu.classList.add('hidden');
    }
    if (!e.target.closest('#share-menu') && !e.target.closest('#btn-share')) {
      shareMenu.classList.add('hidden');
    }
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      if (e.key === 'Escape') {
        e.target.blur();
        closeLibrary();
      }
      return;
    }

    if (e.key === 'Escape') {
      closePopovers();
      closeDial();
      closeLibrary();
      closeQuantumDraw();
      infoModal.classList.add('hidden');
      return;
    }

    const anyModalOpen =
      !dialOverlay.classList.contains('hidden') ||
      !libraryModal.classList.contains('hidden') ||
      !drawModal.classList.contains('hidden') ||
      !infoModal.classList.contains('hidden');

    if (anyModalOpen) return;

    const k = e.key.toLowerCase();
    if (e.key === 'ArrowDown' || k === 'j' || e.key === ' ') {
      e.preventDefault();
      scrollByCards(1);
    } else if (e.key === 'ArrowUp' || k === 'k') {
      e.preventDefault();
      scrollByCards(-1);
    } else if (e.key === 'ArrowRight' || k === 'l') {
      e.preventDefault();
      jumpToAdjacentBook(1);
    } else if (e.key === 'ArrowLeft' || k === 'h') {
      e.preventDefault();
      jumpToAdjacentBook(-1);
    } else if (k === 'c') {
      openDial('cat');
    } else if (k === 'b') {
      openDial('books');
    } else if (k === 'n') {
      openDial('insight');
    } else if (k === 'f') {
      toggleLike();
    } else if (k === 'm') {
      const entry = getActiveEntry();
      if (entry) toggleBookmark(entry.bookId);
    } else if (e.key === '/') {
      e.preventDefault();
      openLibrary('books', true);
    } else if (k === 'd') {
      openQuantumDraw();
    } else if (k === 'z') {
      btnZen.click();
    } else if (e.key === '?') {
      openShortcutsGuide();
    }
  });

  // Register offline Service Worker
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Boot
  loadState();
  applyDisplayPrefs();
  rebuildFeed('b01', 0);

  setTimeout(() => {
    if (!hintDismissed) swipeHintEl.classList.add('fade');
  }, 5000);
})();
