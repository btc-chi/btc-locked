import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { formatTime } from './utils/time';

test('renders timer with default 60-minute work duration', () => {
  render(<App />);
  expect(screen.getByText('60:00')).toBeInTheDocument();
});

test('T key toggles theme attribute on document root', () => {
  render(<App />);
  const initialTheme = document.documentElement.getAttribute('data-theme');
  fireEvent.keyDown(document, { key: 't' });
  const toggledTheme = document.documentElement.getAttribute('data-theme');
  expect(toggledTheme).not.toBe(initialTheme);
});

test('formatTime formats seconds correctly', () => {
  expect(formatTime(3600)).toBe('60:00');
  expect(formatTime(90)).toBe('01:30');
  expect(formatTime(0)).toBe('00:00');
  expect(formatTime(59)).toBe('00:59');
});
