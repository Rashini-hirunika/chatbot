import { render, screen } from '@testing-library/react';
import App from './App';

test('renders chat header title', () => {
  render(<App />);
  const linkElement = screen.getByText(/Gemini Smart Bot/i);
  expect(linkElement).toBeInTheDocument();
});

test('renders input placeholder', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/Ask me anything.../i);
  expect(inputElement).toBeInTheDocument();
});
