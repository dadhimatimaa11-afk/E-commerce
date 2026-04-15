import React, { useState } from "react";
import "../SearchBar.css";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 2) {
      try {
        const res = await fetch("http://localhost:5000/api/suggestions?query=" + value);
        const data = await res.json();
        setSuggestions(data);
      } catch (err) {
        console.error("❌ Suggestion Error:", err);
      }
    } else {
      setSuggestions([]);
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search Ayurvedic products..."
      />
      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((item) => (
            <li key={item._id}>{item.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
