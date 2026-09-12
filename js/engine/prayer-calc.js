/**
 * Offline daily prayer-time calculation — Muslim World League method
 * (Fajr 18°, Isha 17°, Asr shadow factor 1 = Shafi'i/Maliki/Hanbali).
 *
 * Standard solar-position + hour-angle astronomical method (the same
 * approach published by praytimes.org and used by most prayer-time
 * calculators/apps). No network call: once latitude/longitude are known,
 * everything here is pure math, consistent with the rest of this app never
 * calling a third-party server.
 *
 * Accuracy: within roughly a minute of official published tables — plenty
 * for a learner's reference, not a replacement for the local mosque's
 * announced times (the UI carries that caveat explicitly).
 */

const RAD = Math.PI / 180;

const sin = (deg) => Math.sin(deg * RAD);
const cos = (deg) => Math.cos(deg * RAD);
const tan = (deg) => Math.tan(deg * RAD);
const arcsin = (x) => Math.asin(x) / RAD;
const arccos = (x) => Math.acos(Math.min(1, Math.max(-1, x))) / RAD;
const arctan2 = (y, x) => Math.atan2(y, x) / RAD;
const arccot = (x) => arctan2(1, x);

function fix360(angle) {
  const a = angle - 360 * Math.floor(angle / 360);
  return a < 0 ? a + 360 : a;
}

function fix24(hour) {
  const h = hour - 24 * Math.floor(hour / 24);
  return h < 0 ? h + 24 : h;
}

/** Julian date at 0h UT for a Gregorian calendar date. */
function julianDate(year, month, day) {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

/** Sun declination (degrees) and equation of time (hours) for a Julian date. */
function sunPosition(jd) {
  const D = jd - 2451545.0;
  const g = fix360(357.529 + 0.98560028 * D);
  const q = fix360(280.459 + 0.98564736 * D);
  const L = fix360(q + 1.915 * sin(g) + 0.02 * sin(2 * g));
  const e = 23.439 - 0.00000036 * D;

  const rightAscension = fix24(arctan2(cos(e) * sin(L), cos(L)) / 15);
  const equation = q / 15 - rightAscension;
  const declination = arcsin(sin(e) * sin(L));

  return { declination, equation };
}

const FAJR_ANGLE = 18;
const ISHA_ANGLE = 17;
const TWILIGHT_ANGLE = 0.833; // atmospheric refraction + solar radius, standard sunrise/sunset dip

const ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

/**
 * @param {Date} date - local calendar date to compute for
 * @param {number} lat - decimal degrees, positive north
 * @param {number} lng - decimal degrees, positive east
 * @param {number} timezoneOffsetHours - hours east of UTC for `date` (DST-aware)
 * @param {number} [asrFactor=1] - shadow-length factor: 1 = Shafi'i/Maliki/Hanbali, 2 = Hanafi
 * @returns {Record<'fajr'|'sunrise'|'dhuhr'|'asr'|'maghrib'|'isha', number>} decimal hours in [0, 24)
 */
export function computePrayerTimes(date, lat, lng, timezoneOffsetHours, asrFactor = 1) {
  // Shift the Julian date to local mean solar time at this longitude, so the
  // sun-angle formulas below read naturally in "hours from local solar noon".
  const jDate = julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
  const { declination: decl, equation: eqt } = sunPosition(jDate + 0.5);

  const noon = fix24(12 - eqt);

  const hourAngle = (angleBelowHorizon) => {
    const cosH = (-sin(angleBelowHorizon) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat));
    return arccos(cosH) / 15;
  };

  const asrAngleBelowHorizon = -arccot(asrFactor + tan(Math.abs(lat - decl)));

  const raw = {
    fajr: noon - hourAngle(FAJR_ANGLE),
    sunrise: noon - hourAngle(TWILIGHT_ANGLE),
    dhuhr: noon,
    asr: noon + hourAngle(asrAngleBelowHorizon),
    maghrib: noon + hourAngle(TWILIGHT_ANGLE),
    isha: noon + hourAngle(ISHA_ANGLE),
  };

  // raw[*] is in local mean solar time (UTC + lng/15); shift to the device's
  // actual civil timezone.
  const shift = timezoneOffsetHours - lng / 15;
  const times = {};
  for (const key of ORDER) {
    times[key] = fix24(raw[key] + shift);
  }
  return times;
}

/** "5.5" -> "05:30". */
export function formatDecimalHour(decimalHours) {
  let h = Math.floor(decimalHours);
  let m = Math.round((decimalHours - h) * 60);
  if (m === 60) {
    m = 0;
    h = (h + 1) % 24;
  }
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export const PRAYER_ORDER = ORDER;
