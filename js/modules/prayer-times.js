import { el, render, createTopBar } from '../ui/renderer.js';
import { computePrayerTimes, formatDecimalHour, PRAYER_ORDER } from '../engine/prayer-calc.js';

const LOCATION_KEY = 'prayer-location';

const PRAYER_LABELS = {
  fajr: { ar: 'الفجر', fr: 'Fajr — aube' },
  sunrise: { ar: 'الشروق', fr: 'Lever du soleil' },
  dhuhr: { ar: 'الظهر', fr: 'Dhuhr — midi' },
  asr: { ar: 'العصر', fr: "Asr — après-midi" },
  maghrib: { ar: 'المغرب', fr: 'Maghrib — coucher du soleil' },
  isha: { ar: 'العشاء', fr: 'Isha — nuit' },
};

function readLocation() {
  try {
    const raw = localStorage.getItem(LOCATION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.lat === 'number' && typeof parsed?.lng === 'number') return parsed;
    return null;
  } catch {
    return null;
  }
}

function writeLocation(lat, lng) {
  try {
    localStorage.setItem(LOCATION_KEY, JSON.stringify({ lat, lng }));
  } catch {
    // Storage blocked — the browser will just be asked again next visit.
  }
}

/** Only the prayers proper, in display order, excluding the sunrise marker. */
const PRAYERS_ONLY = PRAYER_ORDER.filter((key) => key !== 'sunrise');

function nextPrayerInfo(times, now) {
  const nowHours = now.getHours() + now.getMinutes() / 60;
  for (const key of PRAYERS_ONLY) {
    if (times[key] > nowHours) {
      const minutesLeft = Math.round((times[key] - nowHours) * 60);
      return { key, minutesLeft };
    }
  }
  // Every prayer today has passed — next one is tomorrow's Fajr.
  const minutesLeft = Math.round((24 - nowHours + times.fajr) * 60);
  return { key: 'fajr', minutesLeft, tomorrow: true };
}

function formatCountdown(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return `${h} h ${String(m).padStart(2, '0')}`;
}

function renderTimesCard(lat, lng) {
  const now = new Date();
  const timezoneOffsetHours = -now.getTimezoneOffset() / 60;
  const times = computePrayerTimes(now, lat, lng, timezoneOffsetHours);
  const next = nextPrayerInfo(times, now);

  const rows = PRAYERS_ONLY.map((key) => {
    const isNext = key === next.key;
    const label = PRAYER_LABELS[key];
    return el('div', { className: `prayer-times__row ${isNext ? 'prayer-times__row--next' : ''}` },
      el('div', { className: 'prayer-times__name' },
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)' } }, label.ar),
        el('span', { className: 'prayer-times__name-fr' }, label.fr)
      ),
      el('span', { className: 'prayer-times__time' }, formatDecimalHour(times[key]))
    );
  });

  // Sunrise shown separately: a marker learners look for, not a prayer to perform.
  const sunriseRow = el('div', { className: 'prayer-times__sunrise' },
    el('span', {}, `Lever du soleil (${PRAYER_LABELS.sunrise.ar})`),
    el('span', {}, formatDecimalHour(times.sunrise))
  );

  const nextLabel = PRAYER_LABELS[next.key].fr.split(' — ')[0];
  const countdown = el('p', { className: 'prayer-times__next' },
    next.tomorrow
      ? `Prochaine prière : ${nextLabel} demain, dans ${formatCountdown(next.minutesLeft)}`
      : `Prochaine prière : ${nextLabel} dans ${formatCountdown(next.minutesLeft)}`
  );

  const refreshBtn = el('button', {
    className: 'btn btn--outline',
    type: 'button',
    style: { marginTop: 'var(--space-md)' },
    onClick: () => requestLocation(true)
  }, '📍 Actualiser ma position');

  return el('div', { className: 'card prayer-times__card' },
    countdown,
    ...rows,
    sunriseRow,
    el('p', { className: 'prayer-times__disclaimer' },
      "Horaires calculés automatiquement (méthode Ligue Islamique Mondiale) — à titre indicatif. Vérifiez auprès de votre mosquée locale pour les horaires officiels, notamment pendant le Ramadan."
    ),
    refreshBtn
  );
}

function renderPermissionCard(onRequest, errorMessage) {
  return el('div', { className: 'card prayer-times__card' },
    el('p', { style: { marginBottom: 'var(--space-md)' } },
      "Pour afficher les heures de prière de votre position, l'application a besoin de votre localisation. Elle n'est utilisée que sur votre appareil, jamais envoyée ailleurs."
    ),
    errorMessage ? el('p', { className: 'prayer-times__error' }, errorMessage) : null,
    el('button', {
      className: 'btn btn--primary btn--large',
      type: 'button',
      onClick: onRequest
    }, '📍 Activer la localisation')
  );
}

let contentSlot = null;

function requestLocation(forceRefresh) {
  if (!contentSlot) return;

  if (!('geolocation' in navigator)) {
    render(contentSlot, renderPermissionCard(
      () => requestLocation(true),
      "La localisation n'est pas disponible sur cet appareil."
    ));
    return;
  }

  render(contentSlot, el('p', {
    role: 'status',
    style: { color: 'var(--color-text-light)', textAlign: 'center', padding: 'var(--space-lg) 0' }
  }, 'Localisation en cours…'));

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      writeLocation(latitude, longitude);
      render(contentSlot, renderTimesCard(latitude, longitude));
    },
    (error) => {
      const message = error.code === error.PERMISSION_DENIED
        ? "Localisation refusée. Vous pouvez l'autoriser dans les réglages de votre navigateur, puis réessayer."
        : "Localisation indisponible pour le moment. Réessayez dans un instant.";
      render(contentSlot, renderPermissionCard(() => requestLocation(true), message));
    },
    { maximumAge: forceRefresh ? 0 : 15 * 60 * 1000, timeout: 10000 }
  );
}

export function renderPrayerTimesScreen(container) {
  const topBar = createTopBar('Heures de prière', () => { window.location.hash = '#/level/prayer'; });

  contentSlot = el('div');

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' }, contentSlot)
    )
  );

  render(container, view);

  const cached = readLocation();
  if (cached) {
    render(contentSlot, renderTimesCard(cached.lat, cached.lng));
  } else {
    render(contentSlot, renderPermissionCard(() => requestLocation(false)));
  }
}
