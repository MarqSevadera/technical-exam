import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TaskManager', () => {
  render(<App />);
  expect(screen.getByText(/Task/i)).toBeInTheDocument();
});
