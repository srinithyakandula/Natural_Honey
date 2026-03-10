import React, { useState } from "react";

function Search() {

  const [search, setSearch] = useState("");

  return (
    <div style={{ padding: "40px" }}>
      <h1>Search Products</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Searching for: {search}</p>
    </div>
  );
}

export default Search;