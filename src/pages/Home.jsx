// src/pages/Home.jsx
import { useEffect } from 'react';
import { useBookContext } from '../context/BookContext';
import BookCard from '../components/BookCard';
import './Home.css';

export default function Home() {
  const { books, loading, searchBooks } = useBookContext();

  useEffect(() => {
    // Cargar libros destacados al inicio
    searchBooks('best sellers 2024 fiction', 6);
  }, []);

  return (
    <div className="page home-page">
      <div className="hero">
        <h1>Bienvenido a Biblioteca en Línea</h1>
        <p>Explora millones de libros y alquila los que más te gusten</p>
        <button 
          className="btn btn-hero"
          onClick={() => window.location.href = '/browse'}
        >
          Explorar Catálogo
        </button>
      </div>

      <section className="featured-books">
        <h2>Libros Destacados</h2>
        {loading ? (
          <div className="loading">Cargando libros...</div>
        ) : (
          <div className="books-grid">
            {books.slice(0, 6).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}