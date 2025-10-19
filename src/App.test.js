import { render, screen } from '@testing-library/react';
import App from './App';

test('renders music sharing heading', () => {
  render(<App />);
  const heading = screen.getByText(/Welcome to the music sharing app/i);
  expect(heading).toBeInTheDocument();
});
