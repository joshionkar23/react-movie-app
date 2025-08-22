import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchComponent from '../SearchComponent';

describe('SearchComponent', () => {
  it('renders correctly with initial query', () => {
    render(<SearchComponent initialQuery="initial" onSearch={jest.fn()} />);
    
    const input = screen.getByPlaceholderText('Search...');
    expect(input).toBeInTheDocument();
    expect(input.value).toBe('initial');
  });

  it('renders correctly without initial query', () => {
    render(<SearchComponent onSearch={jest.fn()} />);
    
    const input = screen.getByPlaceholderText('Search...');
    expect(input).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  it('updates the state when the input changes', () => {
    render(<SearchComponent onSearch={jest.fn()} />);
    
    const input = screen.getByPlaceholderText('Search...');
    
    fireEvent.change(input, { target: { value: 'New query' } });
    expect(input.value).toBe('New query');
  });

  it('calls onSearch when the search button is clicked', () => {
    const mockOnSearch = jest.fn();
    render(<SearchComponent onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText('Search...');
    const button = screen.getByText('Search');
    
    fireEvent.change(input, { target: { value: 'Test query' } });
    fireEvent.click(button);

    expect(mockOnSearch).toHaveBeenCalledWith('Test query');
  });

  it('calls onSearch when the Enter key is pressed', () => {
    const mockOnSearch = jest.fn();
    render(<SearchComponent onSearch={mockOnSearch} />);
    const input = screen.getByPlaceholderText('Search...');
    
    fireEvent.change(input, { target: { value: 'Test query' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter', charCode: 13 });
    
    expect(mockOnSearch).toHaveBeenCalledWith('Test query');
  });
});