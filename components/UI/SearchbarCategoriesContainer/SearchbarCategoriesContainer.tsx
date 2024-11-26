import React from 'react';
import CategoriesGrid from '../CategoriesGrid/CategoriesGrid';
import SearchBar from '../SearchBar/SearchBar';

const SearchbarCategoriesContainer = () => {
  return (
    <>
      <SearchBar />
      <CategoriesGrid delayToggle={true} />
    </>
  );
};

export default SearchbarCategoriesContainer;
