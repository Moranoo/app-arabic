import { el } from '../ui/renderer.js';
import { clearProfile } from '../profile.js';

/**
 * Small top-bar action shared by every kids screen to switch back to the
 * profile picker (adult <-> kid) without clearing progress data.
 */
export function renderProfileSwitchButton() {
  return el('button', {
    className: 'top-bar__action',
    'aria-label': 'Changer de profil',
    onClick: () => {
      clearProfile();
      window.location.reload();
    }
  }, '👋');
}
