import { render, screen } from '@testing-library/react';
import App from './App';

test('renders product card and greeting', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 2, name: /wireless headphones/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 1, name: /hello,/i })
  ).toBeInTheDocument();
});
