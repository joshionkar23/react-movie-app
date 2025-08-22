import React, { useState } from 'react';

interface GenreSelectorProps {
  genres: string[];
  selectedGenre?: string;
  onSelect?: (genre: string) => void;
  className: string;
}

const GenreSelectorcomponent: React.FC<GenreSelectorProps> = ({ genres, selectedGenre = null, onSelect, className  }) => {
  const [selected, setSelected] = useState<string | null>(selectedGenre);

  const handleClick = (genre: string) => {
    setSelected(genre);
    if (onSelect) {
      onSelect(genre);
    }
  };

  return (
    <div className={className}>
      {genres.map((genre) => {
        const isSelected = genre === selected;
        return (
          <button
            key={genre}
            onClick={() => handleClick(genre)}
            style={{
              backgroundColor: isSelected ? 'blue' : 'white',
              color: isSelected ? 'white' : 'black',
              padding: '10px 20px',
              margin: '5px',
              borderRadius: '5px',
              border: isSelected ? '2px solid blue' : '1px solid gray'
            }}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
};

export default GenreSelectorcomponent;