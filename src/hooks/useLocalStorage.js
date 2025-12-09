import { useEffect, useState } from "react";

export function useBooksApi(query) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) return;

    setLoading(true);

    fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`)
      .then(res => res.json())
      .then(data => {
        const formatted = data.items.map(item => ({
          id: item.id,
          title: item.volumeInfo.title,
          author: item.volumeInfo.authors?.[0] || "Desconocido",
          description: item.volumeInfo.description || "Sin descripción",
          image: item.volumeInfo.imageLinks?.thumbnail,
          isbn: item.volumeInfo.industryIdentifiers?.[0]?.identifier
        }));
        setBooks(formatted);
        setLoading(false);
      });
  }, [query]);

  return { books, loading };
}
