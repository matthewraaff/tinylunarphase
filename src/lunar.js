// Minimal lunar phase calculator.
// Inspired by https://jasonsturges.medium.com/a5219acbfe6e
// Moon age is calculated using methods from Astronomical Algorithms (Jean Meeus)
// License: BSD 3-Clause - Matthew Raaff
// Pull requests welcome :)

const lunarMonth = 29.530588853;
const phasesObject = {
  0: {
      text: 'New Moon',
      emoji: '🌑',
  },
  1: {
      text: 'Waxing Crescent',
      emoji: '🌒'
  },
  2: {
      text: 'First Quarter',
      emoji: '🌓'
  },
  3: {
      text: 'Waxing Gibbous',
      emoji: '🌔'
  },
  4: {
      text: 'Full Moon',
      emoji: '🌕'
  },
  5: {
      text: 'Waning Gibbous',
      emoji: '🌖'
  },
  6: {
      text: 'Last Quarter',
      emoji: '🌗'
  },
  7: {
      text: 'Waning Crescent',
      emoji: '🌘'
  }
};

const ASTRONOMICAL_CONSTS = {
  EPOCH: 2451545.0,
  ELONGATION_START: 297.85036,
  ELONGATION_SPEED: 12.1907491165,
  ANOMALY_START: 134.9634,
  ANOMALY_SPEED: 13.064993,
  SUN_ANOMALY_START: 357.5291,
  SUN_ANOMALY_SPEED: 0.98560028,
  CORRECTION_C1: 6.289,
  CORRECTION_C2: 1.274,
  CORRECTION_C3: 0.658,
  CORRECTION_C4: -2.101,
};

/**
 * Get the converted julian date from a date object.
 * @param {Date} date
 * @returns {number}
 */
export function getJulianDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('Invalid Date');
  }
  return (date.getTime() / 86400000) + 2440587.5;
}

/**
 * Get the age of the moon in days.
 * @param {Date} [date]
 * @returns {number}
 */
export function ageOfMoon(date = new Date()) {
  const jd = getJulianDate(date);
  const daysSinceEpoch = jd - ASTRONOMICAL_CONSTS.EPOCH;

  const meanElongation = (ASTRONOMICAL_CONSTS.ELONGATION_START + ASTRONOMICAL_CONSTS.ELONGATION_SPEED * daysSinceEpoch) % 360;
  const moonMeanAnomaly = (ASTRONOMICAL_CONSTS.ANOMALY_START + ASTRONOMICAL_CONSTS.ANOMALY_SPEED * daysSinceEpoch) % 360;
  const sunMeanAnomaly = (ASTRONOMICAL_CONSTS.SUN_ANOMALY_START + ASTRONOMICAL_CONSTS.SUN_ANOMALY_SPEED * daysSinceEpoch) % 360;

  const meanElongationRad = meanElongation * Math.PI / 180;
  const moonMeanAnomalyRad = moonMeanAnomaly * Math.PI / 180;
  const sunMeanAnomalyRad = sunMeanAnomaly * Math.PI / 180;

  const elongationCorrectionDeg =
    ASTRONOMICAL_CONSTS.CORRECTION_C1 * Math.sin(moonMeanAnomalyRad) +
    ASTRONOMICAL_CONSTS.CORRECTION_C2 * Math.sin(2 * meanElongationRad - moonMeanAnomalyRad) +
    ASTRONOMICAL_CONSTS.CORRECTION_C3 * Math.sin(2 * meanElongationRad) +
    ASTRONOMICAL_CONSTS.CORRECTION_C4 * Math.sin(sunMeanAnomalyRad);

  const trueElongationDeg = meanElongation + elongationCorrectionDeg;

  let phaseFraction = (trueElongationDeg / 360) % 1;
  if (phaseFraction < 0) {
    phaseFraction += 1;
  }
  if (phaseFraction >= 1) {
    phaseFraction = 0;
  }

  return phaseFraction * lunarMonth;
}

/**
 * Get the moon phase.
 * @param {Date} [date]
 * @returns {{ text: string, emoji: string }}
 */
export function getMoonPhase(date = new Date()) {
  const phase = Math.floor((ageOfMoon(date) / lunarMonth) * 8 + 0.5) % 8;
  return phasesObject[phase];
}

