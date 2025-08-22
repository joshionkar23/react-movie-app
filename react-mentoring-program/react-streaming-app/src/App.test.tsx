import { render, screen } from '@testing-library/react';
import React from 'react';
import App from './App';

test('renders React Streaming App text', () => {
  render(<App />);
  const linkElement = screen.getByText(/React Streaming App/i);
  expect(linkElement).toBeInTheDocument();
});