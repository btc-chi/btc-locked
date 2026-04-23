import { formatTime, parseTime, formatDisplayTime } from './utils/time';

test('formatTime formats seconds as MM:SS', () => {
  expect(formatTime(3600)).toBe('60:00');
  expect(formatTime(90)).toBe('01:30');
  expect(formatTime(0)).toBe('00:00');
  expect(formatTime(65)).toBe('01:05');
});

test('parseTime parses minute input', () => {
  expect(parseTime('60')).toBe(3600);
  expect(parseTime('30')).toBe(1800);
});

test('parseTime parses second input with s suffix', () => {
  expect(parseTime('45s')).toBe(45);
  expect(parseTime('1s')).toBe(1);
});

test('formatDisplayTime shows minutes for values >= 60s', () => {
  expect(formatDisplayTime(3600)).toBe('60');
  expect(formatDisplayTime(1800)).toBe('30');
});

test('formatDisplayTime shows seconds suffix for values < 60s', () => {
  expect(formatDisplayTime(30)).toBe('30s');
  expect(formatDisplayTime(1)).toBe('1s');
});
