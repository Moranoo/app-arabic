import { el, render } from '../ui/renderer.js';
import { setProfile } from '../profile.js';

/**
 * First-launch screen: "who is this for?" — decides adult vs kid profile.
 * Shown once (until the profile is cleared via "changer de profil").
 */
export function renderProfilePicker(container, onChoice) {
  function choose(profile) {
    setProfile(profile);
    // Always start from a clean slate: a leftover hash from before a profile
    // switch (e.g. "#/kids/letter/5") would otherwise make the router try to
    // resolve that stale route instead of routing fresh for the new profile.
    window.location.hash = '#/';
    onChoice(profile);
  }

  const view = el('div', { className: 'profile-picker' },
    el('div', { className: 'profile-picker__hero' },
      el('div', { className: 'profile-picker__arabic arabic' }, 'بِسْمِ اللَّهِ'),
      el('h1', { className: 'profile-picker__title' }, "Apprenons l'Arabe Coranique"),
      el('p', { className: 'profile-picker__subtitle' }, 'Pour qui est cette visite ?')
    ),
    el('div', { className: 'profile-picker__choices' },
      el('button', {
        className: 'profile-picker__choice',
        type: 'button',
        onClick: () => choose('adult')
      },
        el('span', { className: 'profile-picker__choice-emoji' }, '🧑'),
        el('span', { className: 'profile-picker__choice-label' }, "C'est pour moi")
      ),
      el('button', {
        className: 'profile-picker__choice profile-picker__choice--kid',
        type: 'button',
        onClick: () => choose('kid')
      },
        el('span', { className: 'profile-picker__choice-emoji' }, '🧒'),
        el('span', { className: 'profile-picker__choice-label' }, 'Pour mon enfant')
      )
    )
  );

  render(container, view);
}
