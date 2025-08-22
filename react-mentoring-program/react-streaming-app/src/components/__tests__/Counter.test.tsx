import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from '../Counter';

// Test case 1: Check if the Counter component renders the initial value
test('renders initial value passed as prop', () => {
  render(<Counter initialValue={10} />);
  const valueElement = screen.getByText(/Value: 10/i);
  expect(valueElement).toBeInTheDocument();
});

// Test case 2: Check if decrement button decreases the value
test('clicking decrement button decreases the value', () => {
  render(<Counter initialValue={10} />);
  const decrementButton = screen.getByText(/Decrement/i);
  
  // Click on decrement button
  fireEvent.click(decrementButton);

  // Check if value decreased by 1
  const valueElement = screen.getByText(/Value: 9/i);
  expect(valueElement).toBeInTheDocument();
});

// Test case 3: Check if increment button increases the value
test('clicking increment button increases the value', () => {
  render(<Counter initialValue={10} />);
  const incrementButton = screen.getByText(/Increment/i);
  
  // Click on increment button
  fireEvent.click(incrementButton);

  // Check if value increased by 1
  const valueElement = screen.getByText(/Value: 11/i);
  expect(valueElement).toBeInTheDocument();
});