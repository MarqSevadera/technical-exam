import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TicketManager', () => {
  render(<App />);
  expect(screen.getByText(/Ticket/i)).toBeInTheDocument();
});
