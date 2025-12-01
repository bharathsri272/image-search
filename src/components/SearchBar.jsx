import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar-container">
      <input
        placeholder="Search for images…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  );
}
