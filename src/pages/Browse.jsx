// src/pages/Browse.jsx
import { useBooksApi } from "../hooks/useBooksApi";
import { useRentals } from "../hooks/useRentals";
import { useBookContext } from "../context/BookContext";
import SearchBar from "../components/SearchBar";
import BookList from "../components/BookList";

export default function Browse() {
  const { searchQuery, setSearchQuery } = useBookContext();

  // Si por alguna razón viniera vacío, usamos "harry potter" como por defecto
  const query = searchQuery || "harry potter";

  const { books = [], loading, error } = useBooksApi(query);
  const { rentBook } = useRentals(); // si ya no lo usas, puedes quitarlo

  return (
    <div className="container">
      <h1>Biblioteca en línea</h1>

      {/* Buscador conserva su comportamiento:
          ahora setQuery en realidad es setSearchQuery del contexto */}
      <SearchBar setQuery={setSearchQuery} />

      {loading && <p className="loader">Cargando...</p>}

      {error && <p>Error al buscar libros. Intenta nuevamente.</p>}

      {!loading && !error && books.length === 0 && (
        <p>No se encontraron libros</p>
      )}

      <BookList books={books} onRent={rentBook} />
    </div>
  );
}
