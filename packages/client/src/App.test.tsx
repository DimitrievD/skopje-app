import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders YourSkopje app', () => {
  render(<App />);
  const headerElement = screen.getByText(/YourSkopje/i);
  expect(headerElement).toBeInTheDocument();
});
