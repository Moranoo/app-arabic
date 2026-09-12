import { el, render, icons } from '../ui/renderer.js';
import { CURRICULUM } from '../data/curriculum.js';
import { toggleTheme, isDark } from '../theme.js';
import { getLevelProgress } from '../progress.js';
import { CHANGELOG, CURRENT_VERSION, CURRENT_VERSION_DATE } from '../data/changelog.js';
import { clearProfile } from '../profile.js';
import { renderInstallCard } from './install-card.js';

const SEEN_VERSION_KEY = 'changelog-seen-version';
const MONTHS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

function formatDateFr(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${d} ${MONTHS_FR[m - 1]} ${y}`;
}

function renderStarsBadge(levelId) {
  const p = getLevelProgress(levelId);
  if (!p) return null;
  const starChar = p.stars === 3 ? '★★★' : p.stars === 2 ? '★★☆' : '★☆☆';
  const color = p.stars === 3 ? '#FFD700' : p.stars === 2 ? '#4A90D9' : '#9A9AB0';
  return el('span', {
    style: {
      fontSize: '0.75rem',
      color,
      marginLeft: '4px',
      letterSpacing: '1px',
      flexShrink: '0'
    }
  }, starChar);
}

function renderDictionaryButton(router) {
  const btn = el('button', {
    className: 'top-bar__action',
    'aria-label': 'Ouvrir le dictionnaire',
    html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    style: { cursor: 'pointer', color: 'var(--color-text-light)' },
    onClick: () => router.navigate('/dictionary')
  });
  return btn;
}

function renderChangelogModal() {
  const overlay = el('div', { className: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Nouveautés' });
  const modal = el('div', { className: 'modal', style: { textAlign: 'left', maxWidth: '480px', maxHeight: '80vh', overflowY: 'auto' } });

  const entries = CHANGELOG.map(entry =>
    el('div', { style: { marginBottom: 'var(--space-md)' } },
      el('div', { style: { display: 'flex', alignItems: 'baseline', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' } },
        el('strong', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)' } }, `Version ${entry.version}`),
        el('span', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, formatDateFr(entry.date))
      ),
      el('ul', { style: { paddingInlineStart: '1.2em', margin: 0, listStyleType: 'disc' } },
        ...entry.changes.map(c => el('li', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.6', marginBottom: '2px' } }, c))
      )
    )
  );

  const closeBtn = el('button', {
    className: 'btn btn--primary',
    style: { width: '100%', marginTop: 'var(--space-sm)' },
    onClick: () => document.body.removeChild(overlay)
  }, 'Fermer');

  modal.appendChild(el('h2', { style: { fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem', textAlign: 'center' } }, 'Nouveautés'));
  entries.forEach(e => modal.appendChild(e));
  modal.appendChild(closeBtn);
  overlay.appendChild(modal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) document.body.removeChild(overlay);
  });

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      document.body.removeChild(overlay);
      document.removeEventListener('keydown', onKeyDown);
    }
  };
  document.addEventListener('keydown', onKeyDown);

  return overlay;
}

function getSeenVersion() {
  try {
    return localStorage.getItem(SEEN_VERSION_KEY);
  } catch {
    return CURRENT_VERSION; // Storage blocked — don't show a permanent false "unseen update" dot.
  }
}

function markVersionSeen() {
  try {
    localStorage.setItem(SEEN_VERSION_KEY, CURRENT_VERSION);
  } catch {
    // Storage blocked — the "new" dot will just reappear next visit.
  }
}

function renderChangelogButton() {
  const hasUnseenUpdate = getSeenVersion() !== CURRENT_VERSION;

  const dot = hasUnseenUpdate
    ? el('span', {
        style: {
          position: 'absolute', top: '4px', right: '4px',
          width: '8px', height: '8px', borderRadius: '50%',
          background: 'var(--color-error)'
        }
      })
    : null;

  const btn = el('button', {
    className: 'top-bar__action',
    style: { cursor: 'pointer', color: 'var(--color-text-light)', position: 'relative' },
    'aria-label': 'Voir les nouveautés',
    html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
  }, dot);

  btn.addEventListener('click', () => {
    markVersionSeen();
    if (dot) dot.remove();
    document.body.appendChild(renderChangelogModal());
  });

  return btn;
}

/**
 * Lien vers la seconde application (anglais / espagnol), déployée dans
 * /parlons/ sur le même site.
 *
 * C'est un vrai <a> et pas un bouton : on quitte l'application, donc le clic
 * milieu, le « ouvrir dans un nouvel onglet » et l'aperçu du lien au survol
 * doivent marcher comme partout ailleurs.
 *
 * Le href est RELATIF (`parlons/`) et non absolu. Le site est servi sous un
 * préfixe de chemin — moranoo.github.io/app-arabic/ — donc un `/parlons/`
 * absolu pointerait vers moranoo.github.io/parlons/, qui n'existe pas.
 * En relatif, le lien suit le site où qu'il soit déployé.
 */
function renderOtherLanguagesLink() {
  return el('a', {
    className: 'top-bar__action',
    href: 'parlons/',
    'aria-label': "Apprendre d'autres langues : anglais et espagnol",
    title: "Anglais et espagnol",
    // .top-bar__action gère déjà le centrage et la taille ; seul le soulignement
    // du lien est à neutraliser.
    style: { color: 'var(--color-text-light)', textDecoration: 'none' },
    html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  });
}

function renderThemeToggle() {
  const dark = isDark();
  const btn = el('button', {
    className: 'top-bar__action',
    'aria-label': dark ? 'Passer en mode clair' : 'Passer en mode sombre',
    html: dark ? icons.sun : icons.moon,
    style: { cursor: 'pointer', color: 'var(--color-text-light)' }
  });
  btn.addEventListener('click', () => {
    const next = toggleTheme();
    btn.innerHTML = next === 'dark' ? icons.sun : icons.moon;
    btn.setAttribute('aria-label', next === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre');
  });
  return btn;
}

function renderMentionsLegales() {
  const overlay = el('div', { className: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mentions légales' });
  const modal = el('div', { className: 'modal', style: { textAlign: 'left', maxWidth: '480px', maxHeight: '80vh', overflowY: 'auto' } });

  modal.innerHTML = `
    <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;text-align:center">Mentions légales</h2>

    <h3 style="font-size:0.9rem;font-weight:700;color:var(--color-primary);margin:0.75rem 0 0.25rem">Éditeur</h3>
    <p style="font-size:0.85rem;line-height:1.6;color:var(--color-text)">
      Ce site est édité à titre personnel par <strong>Mourad</strong>.<br>
      Hébergement : <strong>GitHub Pages</strong> — GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA.
    </p>

    <h3 style="font-size:0.9rem;font-weight:700;color:var(--color-primary);margin:0.75rem 0 0.25rem">Propriété intellectuelle</h3>
    <p style="font-size:0.85rem;line-height:1.6;color:var(--color-text)">
      L'ensemble du contenu de ce site (code source, textes, données pédagogiques, structure et organisation) constitue une œuvre originale protégée par le droit d'auteur.<br>
      © 2026 Mourad — Apprenons l'Arabe Coranique. Tous droits réservés.<br>
      Toute reproduction, représentation ou diffusion, même partielle, sans autorisation écrite préalable est interdite.
    </p>

    <h3 style="font-size:0.9rem;font-weight:700;color:var(--color-primary);margin:0.75rem 0 0.25rem">Données personnelles &amp; RGPD</h3>
    <p style="font-size:0.85rem;line-height:1.6;color:var(--color-text)">
      Ce site <strong>ne collecte aucune donnée personnelle</strong>. Aucun cookie n'est déposé. Aucun traceur analytics n'est utilisé. Aucun appel réseau vers un serveur tiers n'est effectué lors de la navigation.<br>
      Les seules données stockées le sont localement dans votre navigateur (<code>localStorage</code>) : préférence de thème (clair/sombre) et progression dans les exercices. Ces données ne quittent jamais votre appareil.
    </p>

    <h3 style="font-size:0.9rem;font-weight:700;color:var(--color-primary);margin:0.75rem 0 0.25rem">Polices de caractères</h3>
    <p style="font-size:0.85rem;line-height:1.6;color:var(--color-text)">
      Les polices utilisées (Inter, Amiri, Noto Naskh Arabic) sont auto-hébergées et distribuées sous licence OFL (SIL Open Font License). Aucun appel vers Google Fonts ou tout autre CDN tiers n'est effectué.
    </p>

    <h3 style="font-size:0.9rem;font-weight:700;color:var(--color-primary);margin:0.75rem 0 0.25rem">Limitation de responsabilité</h3>
    <p style="font-size:0.85rem;line-height:1.6;color:var(--color-text)">
      Le contenu de ce site est fourni à titre éducatif et informatif. L'éditeur ne saurait être tenu responsable des erreurs ou omissions dans le contenu pédagogique, ni des dommages résultant de l'utilisation du site.
    </p>
  `;

  const closeBtn = el('button', {
    className: 'btn btn--primary',
    style: { width: '100%', marginTop: '1rem' },
    onClick: () => document.body.removeChild(overlay)
  }, 'Fermer');

  modal.appendChild(closeBtn);
  overlay.appendChild(modal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) document.body.removeChild(overlay);
  });

  // Fermeture au clavier (Escape)
  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      document.body.removeChild(overlay);
      document.removeEventListener('keydown', onKeyDown);
    }
  };
  document.addEventListener('keydown', onKeyDown);

  return overlay;
}

export function renderLevelSelect(container, levels, router) {
  const stages = CURRICULUM.stages || [];
  const contentChildren = [renderInstallCard()];

  stages.forEach(stage => {
    const stageLevels = levels.filter(l => l.stage === stage.id);

    if (stageLevels.length > 0) {
      contentChildren.push(
        el('div', { className: 'stage-header' },
          el('h2', { className: 'stage-header__title' }, stage.name),
          el('p', { className: 'stage-header__description' }, stage.description)
        )
      );

      const levelCards = stageLevels.map((level) => {
        const starsBadge = renderStarsBadge(level.id);
        return el('button', {
          className: 'card card--interactive level-card',
          type: 'button',
          style: { '--level-color': level.color, '--level-color-light': level.color + '18', textAlign: 'inherit' },
          onClick: () => router.navigate(`/level/${level.id}`)
        },
          el('div', { className: 'level-card__icon' }, level.emoji),
          el('div', { className: 'level-card__body' },
            el('div', { className: 'level-card__title', style: { display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' } },
              level.title,
              starsBadge
            ),
            el('div', { className: 'level-card__subtitle' }, level.subtitle)
          ),
          el('div', { className: 'level-card__arrow', html: icons.arrow })
        );
      });

      contentChildren.push(el('div', { className: 'level-list stagger-children' }, ...levelCards));
    }
  });

  // Footer
  const footer = el('footer', {
    style: {
      textAlign: 'center',
      padding: 'var(--space-xl) var(--space-md) var(--space-lg)',
      borderTop: '1px solid var(--color-border)',
      marginTop: 'var(--space-xl)',
      fontSize: 'var(--font-size-xs)',
      color: 'var(--color-text-light)',
      lineHeight: '1.8'
    }
  },
    el('p', {}, '© 2026 Mourad — Apprenons l\'Arabe Coranique'),
    el('p', {}, 'Tous droits réservés · Œuvre originale'),
    el('p', {}, `Version ${CURRENT_VERSION} — ${formatDateFr(CURRENT_VERSION_DATE)}`),
    el('div', { style: { display: 'flex', justifyContent: 'center', gap: 'var(--space-sm)', marginTop: '4px' } },
      el('button', {
        style: {
          background: 'none',
          border: 'none',
          color: 'var(--color-primary)',
          fontSize: 'var(--font-size-xs)',
          cursor: 'pointer',
          textDecoration: 'underline',
          padding: '0'
        },
        onClick: () => {
          markVersionSeen();
          document.body.appendChild(renderChangelogModal());
        }
      }, 'Nouveautés'),
      el('span', { style: { color: 'var(--color-text-light)' } }, '·'),
      el('button', {
        style: {
          background: 'none',
          border: 'none',
          color: 'var(--color-primary)',
          fontSize: 'var(--font-size-xs)',
          cursor: 'pointer',
          textDecoration: 'underline',
          padding: '0'
        },
        onClick: () => document.body.appendChild(renderMentionsLegales())
      }, 'Mentions légales'),
      el('span', { style: { color: 'var(--color-text-light)' } }, '·'),
      el('button', {
        style: {
          background: 'none',
          border: 'none',
          color: 'var(--color-primary)',
          fontSize: 'var(--font-size-xs)',
          cursor: 'pointer',
          textDecoration: 'underline',
          padding: '0'
        },
        onClick: () => {
          clearProfile();
          window.location.reload();
        }
      }, '🧒 Mode enfant')
    )
  );

  contentChildren.push(footer);

  // Top bar maison (home n'a pas de back button)
  const topBar = el('div', { className: 'top-bar' },
    el('span', { className: 'top-bar__title', style: { paddingLeft: 'var(--space-xs)' } }, "Apprenons l'Arabe"),
    renderDictionaryButton(router),
    renderOtherLanguagesLink(),
    renderChangelogButton(),
    renderThemeToggle()
  );

  const view = el('div', { className: 'home' },
    topBar,
    el('div', { className: 'hero' },
      el('div', { className: 'hero__arabic' }, '\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0651\u064E\u0647\u0650'),
      el('h1', { className: 'hero__title' }, "Apprenons l'Arabe Coranique"),
      el('p', { className: 'hero__subtitle' }, "Apprenez à lire et comprendre pas à pas")
    ),
    el('div', { className: 'content' }, ...contentChildren)
  );

  render(container, view);
}
