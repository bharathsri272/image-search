import { useState, useRef, useCallback } from "react";
import useImageSearch from "./hooks/useImageSearch";
import ImageCard from "./components/ImageCard";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // real trigger
  const [page, setPage] = useState(1);

  const { images, loading, hasMore } = useImageSearch(searchTerm, page);

  const observer = useRef();

  // infinite scroll observer
  const lastImageRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  // 🔥 FIXED: search only triggers on Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setSearchTerm(query.trim());
      setPage(1);
    }
  };

  return (
    <div className="container">
      <h1>🔍 Image Search</h1>

      <input
        type="text"
        placeholder="Search images..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <div className="grid">
        {images.map((img, index) => {
          if (index === images.length - 1) {
            return (
              <div ref={lastImageRef} key={img.id}>
                <ImageCard image={img} />
              </div>
            );
          }
          return <ImageCard key={img.id} image={img} />;
        })}
      </div>

      {loading && <p className="loading">Loading…</p>}
      {!loading && images.length === 0 && searchTerm && (
        <p>No results found 🫠</p>
      )}
    </div>
  );
}

export default App;
