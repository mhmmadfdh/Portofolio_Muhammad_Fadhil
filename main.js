(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on click (mobile)
    document.querySelectorAll('.nav-link').forEach((a) => {
      a.addEventListener('click', () => {
        if (primaryNav.classList.contains('open')) {
          primaryNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Active nav based on scroll
  const sections = [
    { id: 'home', key: 'home' },
    { id: 'about', key: 'about' },
    { id: 'projects', key: 'projects' },
    { id: 'skills', key: 'skills' },
    { id: 'contact', key: 'contact' }
  ];

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const setActive = (activeId) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('data-nav') === activeId;
      link.dataset.active = isActive ? 'true' : 'false';
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      const id = visible.target.id;
      const map = sections.find((s) => s.id === id);
      if (map) setActive(map.key);
    },
    { root: null, threshold: [0.2, 0.35, 0.5] }
  );

  sections.forEach((s) => {
    const el = document.getElementById(s.id);
    if (el) observer.observe(el);
  });

  // Contact form -> mailto
  const sendBtn = document.getElementById('sendBtn');
  const nameEl = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const messageEl = document.getElementById('message');

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const name = (nameEl?.value || '').trim();
      const email = (emailEl?.value || '').trim();
      const msg = (messageEl?.value || '').trim();

      const subject = encodeURIComponent('Portofolio - Pesan dari Website');
      const bodyLines = [
        'Halo Muhammad,',
        '',
        'Saya ingin menghubungi Anda terkait proyek:',
        msg ? msg : '(pesan belum diisi)',
        '',
        'Nama: ' + (name || '-'),
        'Email: ' + (email || '-'),
        '',
        'Terima kasih.'
      ];

      const body = encodeURIComponent(bodyLines.join('\n'));
      window.location.href = `mailto:fadhilalfikry@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
