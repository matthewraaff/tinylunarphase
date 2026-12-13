import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ageOfMoon, getJulianDate, getMoonPhase } from '../src/lunar.js';

const LUNAR_MONTH = 29.530588853;

function circularDiffDays(actual, expected) {
  const diff = Math.abs(actual - expected);
  return Math.min(diff, LUNAR_MONTH - diff);
}

describe('tinylunarphase', () => {
  const cases = [
    ['2024-02-24T12:30:00Z', LUNAR_MONTH / 2, 'Full Moon', '🌕'],
    ['2024-03-03T15:23:00Z', LUNAR_MONTH * 0.75, 'Last Quarter', '🌗'],
    ['2024-03-10T09:00:00Z', 0, 'New Moon', '🌑'],
    ['2024-03-17T04:11:00Z', LUNAR_MONTH * 0.25, 'First Quarter', '🌓'],
    ['2024-03-25T07:00:00Z', LUNAR_MONTH / 2, 'Full Moon', '🌕'],
    ['2024-04-02T03:15:00Z', LUNAR_MONTH * 0.75, 'Last Quarter', '🌗'],
    ['2024-04-08T18:21:00Z', 0, 'New Moon', '🌑'],
    ['2024-04-15T19:13:00Z', LUNAR_MONTH * 0.25, 'First Quarter', '🌓'],
    ['2024-04-23T23:49:00Z', LUNAR_MONTH / 2, 'Full Moon', '🌕'],
    ['2024-05-01T11:27:00Z', LUNAR_MONTH * 0.75, 'Last Quarter', '🌗'],
  ];

  for (const [iso, expectedAge, expectedText, expectedEmoji] of cases) {
    it(`matches ${expectedText} on ${iso}`, () => {
      const date = new Date(iso);
      const age = ageOfMoon(date);
      assert.ok(
        circularDiffDays(age, expectedAge) < 0.05,
        `expected age ~${expectedAge.toFixed(2)}, got ${age.toFixed(2)}`,
      );
      assert.deepEqual(getMoonPhase(date), { text: expectedText, emoji: expectedEmoji });
    });
  }

  it('matches README example date', () => {
    assert.deepEqual(getMoonPhase(new Date('2024-02-28')), {
      text: 'Waning Gibbous',
      emoji: '🌖',
    });
  });

  it('centers phase buckets around exact syzygies', () => {
    assert.equal(getMoonPhase(new Date('2024-04-08T18:20:00Z')).text, 'New Moon');
    assert.equal(getMoonPhase(new Date('2024-04-08T18:22:00Z')).text, 'New Moon');
    assert.equal(getMoonPhase(new Date('2024-04-23T23:48:00Z')).text, 'Full Moon');
    assert.equal(getMoonPhase(new Date('2024-04-23T23:50:00Z')).text, 'Full Moon');
  });

  it('defaults to current date', () => {
    const phase = getMoonPhase();
    assert.equal(typeof phase.text, 'string');
    assert.equal(typeof phase.emoji, 'string');
    assert.ok(ageOfMoon() >= 0 && ageOfMoon() < LUNAR_MONTH);
  });

  it('throws TypeError on invalid dates', () => {
    assert.throws(() => getJulianDate(new Date('invalid')), TypeError);
    assert.throws(() => ageOfMoon(new Date('')), TypeError);
    assert.throws(() => getMoonPhase(null), TypeError);
  });
});
