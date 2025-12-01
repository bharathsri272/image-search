import { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "53487561-c6ebdd3780275f20abb0a8d7e";

export default function useImageSearch(query, page) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setImages([]);
  }, [query]);

  useEffect(() => {
    if (!query) return;

    setLoading(true);

    axios
      .get(`https://pixabay.com/api/?key=${API_KEY}&q=${query}&page=${page}&per_page=20&image_type=photo`)
      .then((res) => {
        const results = res.data.hits || [];
        setImages((prev) => [...prev, ...results]);
        setHasMore(results.length > 0);
        setLoading(false);
      })
      .catch(() => {
        setHasMore(false);
        setLoading(false);
      });
  }, [query, page]);

  return { images, loading, hasMore };
}
