import { render, screen } from '@testing-library/react';
import App from './App';

test('renders timer display with default 60-minute work duration', () => {
  render(<App />);
  expect(screen.getByText('60:00')).toBeInTheDocument();
});

test('updates document title when timer is idle', () => {
  render(<App />);
  expect(document.title).toBe('LOCKED');
});
