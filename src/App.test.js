import { render, screen } from '@testing-library/react';
import App from './App';
import { formatTime } from './utils/time';

test('formatTime formats seconds into MM:SS', () => {
  expect(formatTime(3600)).toBe('60:00');
  expect(formatTime(90)).toBe('01:30');
  expect(formatTime(0)).toBe('00:00');
});

test('renders timer with default 60-minute work duration', () => {
  render(<App />);
  expect(screen.getByText('60:00')).toBeInTheDocument();
});

test('renders work and rest mode tabs', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'WORK' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'REST' })).toBeInTheDocument();
});

test('document title resets to LOCKED when idle', () => {
  render(<App />);
  expect(document.title).toBe('LOCKED');
});
