import { useState } from "react";

const SearchBar = ({
  onSearch,
}) => {
  const [keyword, setKeyword] =
    useState("");

  const handleChange = (
    e
  ) => {
    const value =
      e.target.value;

    setKeyword(value);

    onSearch(value);
  };

  return (
    <input
      type="text"
      placeholder="Search by name, email or company"
      value={keyword}
      onChange={
        handleChange
      }
    />
  );
};

export default SearchBar;