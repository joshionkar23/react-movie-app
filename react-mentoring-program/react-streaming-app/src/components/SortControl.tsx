import React from 'react';

interface SortControlProps {
  selectedValue: string;
  onChange: (value: string) => void;
  className: string;
}

const SortControl: React.FC<SortControlProps> = ({ selectedValue, onChange, className }) => {
  return (
    <div className={className}>
      <label htmlFor="sort-control">Sort by</label>
      <select
        id="sort-control"
        className='class-select'
        value={selectedValue}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="release_date">Release Date</option>
        <option className='select-title' value="title">Title</option>
      </select>
    </div>
  );
};

export default SortControl;