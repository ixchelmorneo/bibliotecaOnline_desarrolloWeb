// src/components/BookList.jsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./BookCard.css";

export default function BookList({ books = [] }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, isInCart, isProcessing } = useCart();

  const handleAddToCart = (book) => {
    if (!user) {
      alert("Debes iniciar sesión para agregar libros al carrito");
      navigate("/login");
      return;
    }

    addToCart(book); // book YA traerá .id (lo armamos abajo)
  };

  const handleViewDetails = (book) => {
    if (!book) return;

    const id = book.key?.replace("/works/", "") || "no-id";

    navigate(`/book/${id}`, {
      state: { book },
    });
  };

  if (!Array.isArray(books)) {
    return <p>Error al cargar libros</p>;
  }

  return (
    <div className="grid">
      {books.map((book, index) => {
        if (!book) return null;

        const id = book.key?.replace("/works/", "") || `book-${index}`;
        const cover = book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : "https://via.placeholder.com/150";

        const inCart = isInCart(id);

        // construimos el objeto que se guardará en el carrito
        const bookForCart = {
          ...book,
          id, // 👈 este id es el que usará el carrito
          cover,
          title: book.title,
          author: book.author_name?.[0] || "Autor desconocido",
          // price: lo puedes añadir si manejas precios
        };

        return (
          <div className="card" key={id}>
            <img src={cover} alt={book.title} />
            <h3>{book.title}</h3>
            <p>{book.author_name?.[0] || "Autor desconocido"}</p>

            <div className="card-actions">
              {user ? (
                <>
                  <button
                    className={`btn ${
                      inCart ? "btn-in-cart" : "btn-add-to-cart"
                    }`}
                    onClick={() => handleAddToCart(bookForCart)}
                    disabled={isProcessing || inCart}
                  >
                    {inCart ? "✅ En carrito" : "🛒 Agregar al carrito"}
                  </button>

                  {inCart && (
                    <span className="badge-in-cart">En carrito</span>
                  )}
                </>
              ) : (
                <p className="locked">Inicia sesión para Comprar</p>
              )}
<div className="book-card__actions">
              <button
                className="book-card__button book-card__button--primary"
                onClick={() => handleViewDetails(book)}
              >
                Ver detalles
              </button>
            </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
