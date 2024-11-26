import React from "react";
import CategoriesGrid from "../CategoriesGrid/CategoriesGrid";
import SearchBar from "../SearchBar.tsx/SearchBar";

const SearchbarCategoriesContainer = () => {
  return (
    <>
      <SearchBar />
      <div className="">
        {/* <div className="hidden md:block"> */}
        <CategoriesGrid delayToggle={true} />
      </div>
    </>
  );
};

export default SearchbarCategoriesContainer;
