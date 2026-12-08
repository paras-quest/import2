import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const SearchSettings = ({ onSearch, placeholder = "Search settings..." }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <div className="relative mb-6">
      <div className="relative">
        <Icon
          name="Search"
          size={18}
          color="var(--color-text-secondary)"
          className="absolute left-3 top-1/2 transform -translate-y-1/2"
        />
        <Input
          type="search"
          placeholder={placeholder}
          value={searchQuery}
          onChange={handleSearchChange}
          className="pl-10 pr-10 w-full bg-muted border-0 rounded-xl"
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-border rounded-full transition-micro"
          >
            <Icon name="X" size={16} color="var(--color-text-secondary)" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchSettings;