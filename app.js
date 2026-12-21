(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const caseCards = document.querySelectorAll('.case-card');

  // 1. Theme persistence
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  // 2. Mobile nav drawer
  mobileMenuBtn?.addEventListener('click', () => {
    mobileNav?.classList.toggle('open');
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  // 3. Case study category filtering
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      caseCards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 4. Copy email with toast feedback
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email') || 'Sorenshenxx@outlook.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('已复制邮箱：' + email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('已复制邮箱：' + email);
    }
  });
  // 5. Collapsible case study cards (default collapsed)
  const toggleAllBtn = document.getElementById('toggleAllBtn');

  function setCardExpanded(card, expanded) {
    card.classList.toggle('collapsed', !expanded);
    const btn = card.querySelector('.case-toggle-btn');
    const label = card.querySelector('.toggle-label');
    if (btn) btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    if (label) label.textContent = expanded ? '收起详情' : '展开详情';
    updateToggleAllLabel();
  }

  function updateToggleAllLabel() {
    if (!toggleAllBtn) return;
    const visibleCards = Array.from(caseCards).filter((c) => !c.classList.contains('hidden'));
    const allExpanded = visibleCards.length > 0 && visibleCards.every((c) => !c.classList.contains('collapsed'));
    toggleAllBtn.textContent = allExpanded ? '全部收起 ↑' : '全部展开 ↓';
  }

  caseCards.forEach((card) => {
    const top = card.querySelector('.case-top');
    const btn = card.querySelector('.case-toggle-btn');

    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      setCardExpanded(card, card.classList.contains('collapsed'));
    });

    top?.addEventListener('click', () => {
      setCardExpanded(card, card.classList.contains('collapsed'));
    });
  });

  toggleAllBtn?.addEventListener('click', () => {
    const visibleCards = Array.from(caseCards).filter((c) => !c.classList.contains('hidden'));
    const anyCollapsed = visibleCards.some((c) => c.classList.contains('collapsed'));
    visibleCards.forEach((c) => setCardExpanded(c, anyCollapsed));
  });

  // Timeline click auto-expands target case card
  document.querySelectorAll('[data-open-case]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('data-open-case');
      const targetCard = targetId ? document.getElementById(targetId) : null;
      if (targetCard) {
        // Ensure filter doesn't hide the target card
        if (targetCard.classList.contains('hidden')) {
          document.querySelector('.filter-tab[data-filter="all"]')?.click();
        }
        setCardExpanded(targetCard, true);
      }
    });
  });

  // 6. Lightbox for case study charts
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-lightbox]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = card.getAttribute('data-lightbox') || '';
      lightboxImg.alt = card.querySelector('img')?.alt || '';
      lightboxCaption.textContent = card.getAttribute('data-caption') || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
  // 7. Playable Vibe Coding Game Modal (lazy-loads bbti-game.html on open)
  const gameModal = document.getElementById('gameModal');
  const gameIframe = document.getElementById('gameIframe');
  const openGameModalBtn = document.getElementById('openGameModalBtn');
  const gameModalClose = document.getElementById('gameModalClose');

  function openGameModal() {
    if (!gameModal || !gameIframe) return;
    if (!gameIframe.getAttribute('src') || gameIframe.getAttribute('src') === 'about:blank') {
      gameIframe.setAttribute('src', 'bbti-game.html');
    }
    gameModal.classList.add('open');
    gameModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeGameModal() {
    if (!gameModal) return;
    gameModal.classList.remove('open');
    gameModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openGameModalBtn?.addEventListener('click', openGameModal);
  gameModalClose?.addEventListener('click', closeGameModal);
  gameModal?.addEventListener('click', (e) => {
    if (e.target === gameModal) closeGameModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeGameModal();
  });
})();
