import React from 'react';

const SearchBar = ({ setSearchTerm }) => (
  <div className="search-container">
    <input 
      className="search-input" type="text" 
      placeholder="Search projects..." 
      onChange={(e) => setSearchTerm(e.target.value)} 
    />
  </div>
);

export default SearchBar;