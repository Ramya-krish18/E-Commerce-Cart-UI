import React, { useState } from "react";

function SearchBar({ products, setFilteredProducts }) {
  const [search, setSearch] = useState("");

  const handleSearch = (value) => {
    setSearch(value);

    // safety check
    if (!products) return;

    const filtered = products.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredProducts(filtered);
  };

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => handleSearch(e.target.value)}
      style={{
        padding: "10px",
        width: "60%",
        margin: "10px",
        borderRadius: "5px",
      }}
    />
  );
}

export default SearchBar;