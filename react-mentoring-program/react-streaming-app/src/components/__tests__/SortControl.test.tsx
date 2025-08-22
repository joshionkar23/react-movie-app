import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SortControl from '../SortControl';

describe('SortControl component', () => {
  test('renders sort control correctly', () => {
    render(<SortControl selectedValue="releaseDate" onChange={jest.fn()} />);
    
    expect(screen.getByText('Sort by')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Release Date')).toBeInTheDocument();

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(2);
    expect(options.map(option => option.textContent)).toEqual(['Release Date', 'Title']);
  });

  test('calls onChange callback when selection changes', () => {
    const handleChange = jest.fn();
    render(<SortControl selectedValue="releaseDate" onChange={handleChange} />);
    
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'title' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith('title');
  });
});