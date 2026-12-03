// Mobile navigation toggle
const siteHeader = document.getElementById('siteHeader');
const navToggle = document.getElementById('navToggle');
const navToggleLabel = document.getElementById('navToggleLabel');
const siteNav = document.getElementById('siteNav');

function setNavOpen(open) {
  if (!navToggle || !siteNav) return;
  siteNav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  if (navToggleLabel) {
    navToggleLabel.textContent = open ? 'Close menu' : 'Open menu';
  }
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = !siteNav.classList.contains('is-open');
    setNavOpen(isOpen);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNavOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (
      siteNav.classList.contains('is-open') &&
      siteHeader &&
      !siteHeader.contains(event.target)
    ) {
      setNavOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      setNavOpen(false);
      navToggle.focus();
    }
  });
}

// Color theme toggle
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }
}

if (themeToggle) {
  const initialTheme =
    document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'dark'
      : 'light';
  applyTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const nextTheme =
      document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'light'
        : 'dark';
    applyTheme(nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch (e) {}
  });
}

// Active nav link highlight on scroll
const navLinks = siteNav ? Array.from(siteNav.querySelectorAll('a[href^="#"]')) : [];
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && observedSections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === activeId;
          link.classList.toggle('is-active', isActive);
          if (isActive) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  observedSections.forEach((section) => sectionObserver.observe(section));
}

// Project category filtering
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const filterStatus = document.getElementById('filterStatus');

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';
      let visibleCount = 0;

      filterButtons.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === btn));
      });

      projectCards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? '' : 's'}.`;
      }
    });
  });
}

// Project case-study modal
const CASE_STUDIES = {
  'cafe-brand': {
    title: 'Brand Identity, Local Café',
    tags: 'Branding · Illustrator',
    summary:
      'Built a cohesive visual identity and print-ready packaging system for a local café so staff could produce menus, cup sleeves, and social posts consistently.',
    role: 'Brand & Graphic Designer',
    tools: 'Adobe Illustrator, Photoshop',
    highlights: [
      'Primary wordmark, secondary badge, and monochrome stamps for packaging.',
      'Color palette and typography rules packaged into a quick-reference style guide.',
      'Print-ready vector templates handed off for cups, labels, and counter signage.'
    ],
    links: []
  },
  'promo-edit': {
    title: 'Promo Edit for a Product Launch',
    tags: 'Video · After Effects',
    summary:
      'Edited a 60-second vertical promotional reel designed for short-form social feeds, pairing fast-paced product cuts with custom motion typography.',
    role: 'Video Editor & Motion Designer',
    tools: 'Premiere Pro, After Effects',
    highlights: [
      'Structured the 9:16 edit around a 3-second hook and beat-synced pacing.',
      'Designed reusable lower-thirds and kinetic callout titles in After Effects.',
      'Delivered graded masters formatted for social reels and stories.'
    ],
    links: []
  },
  'portfolio-site': {
    title: 'Portfolio Site (this one)',
    tags: 'HTML · CSS · JavaScript',
    summary:
      'Hand-coded static portfolio built without frameworks to keep page weight minimal, typography sharp, and accessibility first-class.',
    role: 'Designer & Front-End Developer',
    tools: 'HTML5, CSS3, Vanilla JS, GitHub Actions',
    highlights: [
      'Semantic landmarks, keyboard-accessible dialog, skip link, and reduced-motion support.',
      'Token-based theming supporting warm paper light mode and dark mode.',
      'Automated static deployment pipeline to GitHub Pages on push to main.'
    ],
    links: [
      {
        label: 'View repository on GitHub',
        href: 'https://github.com/myturnlonelines-ctrl/JamesPortfolio'
      }
    ]
  },
  'upwork-set': {
    title: 'Freelance Client Set, Upwork',
    tags: 'Design · Figma · Canva',
    summary:
      'Ongoing creative support for remote clients covering social media kits, pitch decks, and rapid visual refreshes with fast turnaround.',
    role: 'Freelance Creative Designer',
    tools: 'Figma, Canva, Photoshop',
    highlights: [
      'Reusable social carousels and campaign templates built for client self-editing.',
      'Clean slide decks aligned to each client’s existing brand guidelines.',
      'Consistent communication from brief intake through final export handoff.'
    ],
    links: [
      {
        label: 'View Upwork profile',
        href: 'https://www.upwork.com/freelancers/~017e74860a9ea0509b?mp_source=share'
      }
    ]
  }
};

const projectDialog = document.getElementById('projectDialog');
const dialogClose = document.getElementById('dialogClose');
const dialogTitle = document.getElementById('dialogTitle');
const dialogTags = document.getElementById('dialogTags');
const dialogSummary = document.getElementById('dialogSummary');
const dialogRole = document.getElementById('dialogRole');
const dialogTools = document.getElementById('dialogTools');
const dialogList = document.getElementById('dialogList');
const dialogActions = document.getElementById('dialogActions');

function openCaseStudy(id) {
  const study = CASE_STUDIES[id];
  if (!study || !projectDialog) return;

  dialogTitle.textContent = study.title;
  dialogTags.textContent = study.tags;
  dialogSummary.textContent = study.summary;
  dialogRole.textContent = study.role;
  dialogTools.textContent = study.tools;

  dialogList.innerHTML = '';
  study.highlights.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    dialogList.appendChild(li);
  });

  dialogActions.innerHTML = '';
  study.links.forEach((item) => {
    const a = document.createElement('a');
    a.className = 'btn btn-secondary';
    a.href = item.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = item.label;
    dialogActions.appendChild(a);
  });

  if (typeof projectDialog.showModal === 'function') {
    projectDialog.showModal();
  }
}

document.querySelectorAll('.project-detail-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    openCaseStudy(btn.dataset.project);
  });
});

if (dialogClose && projectDialog) {
  dialogClose.addEventListener('click', () => projectDialog.close());

  projectDialog.addEventListener('click', (event) => {
    if (event.target === projectDialog) {
      projectDialog.close();
    }
  });
}

// Copy email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyStatus = document.getElementById('copyStatus');
let copyResetTimer;

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.copy;
    if (!email) return;

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (e) {}
    }

    if (!copied) {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        copied = document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(temp);
    }

    if (copied) {
      copyEmailBtn.textContent = 'Copied!';
      copyEmailBtn.classList.add('is-copied');
      if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
        copyEmailBtn.classList.remove('is-copied');
        if (copyStatus) copyStatus.textContent = '';
      }, 2000);
    }
  });
}
