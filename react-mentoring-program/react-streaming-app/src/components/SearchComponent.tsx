import React, { useState, ChangeEvent, KeyboardEvent } from 'react';

// Define the types for the props
interface SearchComponentProps {
  initialQuery?: string;
  onSearch: (query: string) => void;
}

const SearchComponent: React.FC<SearchComponentProps> = ({ initialQuery = '', onSearch }) => {
  const [query, setQuery] = useState<string>(initialQuery);

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  const onKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={onChange}
        onKeyPress={onKeyPress}
        placeholder="Search..."
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default SearchComponent;