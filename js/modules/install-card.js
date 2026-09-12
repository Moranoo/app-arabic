import { el } from '../ui/renderer.js';

/**
 * One-time, dismissible nudge to install the app to the home screen.
 *
 * Deliberately NOT a repeating notification and NOT the Notifications API
 * (which needs a permission prompt that can itself get blocked, and would
 * be the exact kind of nagging this is meant to avoid) — just an inline
 * card the user can close once and never see again. Never shown once the
 * app is already running installed.
 */

const DISMISS_KEY = 'install-card-dismissed';

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

function isMobile() {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function isDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) === 'true';
  } catch {
    return false;
  }
}

function setDismissed() {
  try {
    localStorage.setItem(DISMISS_KEY, 'true');
  } catch {
    // Storage blocked — the card will just reappear next visit, no crash either way.
  }
}

/**
 * @returns {HTMLElement|null} the card, or null if it shouldn't show at all
 * (already installed, desktop, or previously dismissed).
 */
export function renderInstallCard() {
  if (isStandalone() || !isMobile() || isDismissed()) return null;

  const card = el('div', { className: 'install-card' });

  const dismissBtn = el('button', {
    className: 'install-card__dismiss',
    type: 'button',
    'aria-label': 'Fermer',
    onClick: () => {
      setDismissed();
      card.remove();
    }
  }, '✕');

  const textEl = el('p', { className: 'install-card__text' });
  const actionsEl = el('div', { className: 'install-card__actions' });

  function showInstallButton(promptEvent) {
    textEl.textContent = "Installez l'app pour l'ouvrir en un geste et l'utiliser hors connexion.";
    actionsEl.replaceChildren(
      el('button', {
        className: 'btn btn--primary',
        type: 'button',
        onClick: async (event) => {
          const current = window.__installPromptEvent;
          if (!current) return;
          event.currentTarget.disabled = true;
          current.prompt();
          await current.userChoice;
          window.__installPromptEvent = null;
          setDismissed();
          card.remove();
        }
      }, 'Installer')
    );
  }

  if (isIOS()) {
    textEl.textContent = "Installez l'app sur votre iPhone : appuyez sur l'icône Partager en bas de Safari, puis « Sur l'écran d'accueil ».";
  } else if (window.__installPromptEvent) {
    showInstallButton(window.__installPromptEvent);
  } else {
    textEl.textContent = "Installez l'app : ouvrez le menu ⋮ de votre navigateur, puis « Ajouter à l'écran d'accueil » (ou « Installer l'application »).";

    // Chrome can fire this after the card already rendered with the generic
    // fallback text (it waits for engagement heuristics on some visits) —
    // upgrade to the one-tap button in place instead of leaving a stale hint.
    window.addEventListener('beforeinstallprompt', function onLatePrompt(event) {
      window.removeEventListener('beforeinstallprompt', onLatePrompt);
      if (!card.isConnected) return;
      window.__installPromptEvent = event;
      showInstallButton(event);
    });
  }

  card.appendChild(el('span', { className: 'install-card__emoji', 'aria-hidden': 'true' }, '📲'));
  card.appendChild(el('div', { className: 'install-card__body' }, textEl, actionsEl));
  card.appendChild(dismissBtn);

  return card;
}
