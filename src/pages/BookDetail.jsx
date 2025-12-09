// src/pages/BookDetail.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useFavorites } from "../hooks/useFavorites";
import "./BookDetail.css";

export default function BookDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams(); // viene de /book/:id

  // libro que viene desde la navegación (BookList)
  const book = location.state?.book || null;

  const [workData, setWorkData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // carrito
  const { addToCart, isInCart, isProcessing } = useCart();
  const { showToast } = useToast();

  // favoritos (hook custom)
  const { isFavorite, toggleFavorite } = useFavorites();

  // Cargar datos extra desde OpenLibrary
  useEffect(() => {
    if (!id) return;

    const fetchWork = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://openlibrary.org/works/${id}.json`
        );

        if (!response.ok) {
          throw new Error("Error al cargar datos del libro");
        }

        const data = await response.json();
        setWorkData(data);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar toda la información del libro.");
      } finally {
        setLoading(false);
      }
    };

    fetchWork();
  }, [id]);

  // Si no tenemos nada de información
  if (!book && !workData) {
    return (
      <div className="book-detail">
        <div className="book-detail__header">
          <button
            type="button"
            className="book-detail__back-btn"
            onClick={() => navigate(-1)}
          >
            ← Volver
          </button>
          <h2 className="book-detail__title">Detalles del libro</h2>
        </div>

        <div className="book-detail__error">
          <h2 className="book-detail__error-title">
            No se encontró información del libro
          </h2>
          <p>Intenta volver atrás y elegir otro título.</p>
        </div>
      </div>
    );
  }

  // ==== Datos combinados ====

  const title = workData?.title || book?.title || "Título no disponible";

  const author =
    book?.author_name?.[0] ||
    (Array.isArray(workData?.authors) && workData.authors.length > 0
      ? workData.authors[0].name || "Autor desconocido"
      : "Autor desconocido");

  const coverId = book?.cover_i || workData?.covers?.[0];
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : "https://via.placeholder.com/240x360?text=Sin+imagen";

  const firstPublishYear =
    book?.first_publish_year ||
    (workData?.created?.value
      ? new Date(workData.created.value).getFullYear()
      : null);

  const editionCount = book?.edition_count ?? null;

  const pages =
    workData?.number_of_pages ||
    book?.number_of_pages_median ||
    null;

  const language =
    (Array.isArray(book?.language) && book.language[0]) ||
    (Array.isArray(workData?.languages) &&
      workData.languages[0]?.key?.replace("/languages/", "")) ||
    "No especificado";

  const publisher = book?.publisher?.[0] || null;

  const description =
    (typeof workData?.description === "string" && workData.description) ||
    (typeof workData?.description === "object" &&
      workData.description?.value) ||
    (typeof book?.description === "string" && book.description) ||
    (typeof book?.description === "object" &&
      book.description?.value) ||
    (Array.isArray(book?.first_sentence) &&
      book.first_sentence.join(" ")) ||
    book?.first_sentence ||
    "No hay descripción disponible.";

  const subjects =
    workData?.subjects ||
    (Array.isArray(book?.subject) ? book.subject : []);

  // id consistente con BookList (usa /works/:id)
  const workId = id || book?.key?.replace("/works/", "") || "no-id";

  const inCart = isInCart(workId);
  const favorite = isFavorite(workId);

  const priceLabel = "$50.00 MXN";

  // ==== Handlers ====

  const handleAddToCart = () => {
    if (!book || inCart) return;

    addToCart({
      ...book,
      workId,
      price: 50,
    });

    showToast("Libro agregado al carrito", "success");
  };

  const handleToggleFavorite = () => {
    if (!book) return;

    const nowFavorite = toggleFavorite(book, workId);

    showToast(
      nowFavorite ? "Añadido a favoritos" : "Eliminado de favoritos",
      nowFavorite ? "info" : "warning"
    );
  };

  // ==== Render ====

  return (
    <div className="book-detail">
      <div className="book-detail__header">
        <button
          type="button"
          className="book-detail__back-btn"
          onClick={() => navigate(-1)}
        >
          ← Volver
        </button>
        <h2 className="book-detail__title">{title}</h2>
      </div>

      {loading && (
        <div className="book-detail__loading">
          <p>Cargando información adicional…</p>
        </div>
      )}

      {error && !loading && (
        <div className="book-detail__error">
          <h2 className="book-detail__error-title">Aviso</h2>
          <p>{error}</p>
        </div>
      )}

      <div className="book-detail__container">
        {/* Columna izquierda */}
        <div>
          <section className="book-detail__cover-section">
            <div>
              <img
                className="book-detail__cover-image"
                src={coverUrl}
                alt={title}
              />
            </div>

            <div className="book-detail__quick-info">
              <p>
                <strong>Autor:</strong> {author}
              </p>

              {firstPublishYear && (
                <p>
                  <strong>Año de publicación:</strong> {firstPublishYear}
                </p>
              )}

              {editionCount != null && (
                <p>
                  <strong>Ediciones:</strong> {editionCount}
                </p>
              )}

              {pages && (
                <p>
                  <strong>Páginas:</strong> {pages}
                </p>
              )}

              {publisher && (
                <p>
                  <strong>Editorial:</strong> {publisher}
                </p>
              )}

              {/* Precio */}
              <div className="book-detail__price">
                <span></span>
                <strong>{priceLabel}</strong>
              </div>

              {/* Acciones */}
              <div className="book-detail__actions">
                <button
                  type="button"
                  className={
                    "book-detail__cart-btn" +
                    (inCart ? " book-detail__cart-btn--in-cart" : "")
                  }
                  onClick={handleAddToCart}
                  disabled={isProcessing || inCart}
                >
                  {inCart ? "✅ En carrito" : "🛒 Agregar al carrito"}
                </button>

                <button
                  type="button"
                  className={
                    "book-detail__favorite-btn" +
                    (favorite ? " book-detail__favorite-btn--active" : "")
                  }
                  onClick={handleToggleFavorite}
                >
                  {favorite ? "❤️ En favoritos" : "🤍 Añadir a favoritos"}
                </button>
              </div>
            </div>
          </section>

          <section className="book-detail__description-section">
            <h3 className="book-detail__description-section-title">
              Descripción
            </h3>
            <div className="book-detail__description-content">
              <p>{description}</p>
            </div>
          </section>
        </div>

        {/* Columna derecha: sidebar */}
        <aside className="book-detail__sidebar">
          <div className="book-detail__sidebar-card">
            <h3 className="book-detail__sidebar-card-title">
              Información adicional
            </h3>
            <p className="book-detail__sidebar-text">
              <strong>Idioma:</strong> {language}
            </p>
            {workData?.subject_places && (
              <p className="book-detail__sidebar-text">
                <strong>Lugares:</strong>{" "}
                {workData.subject_places.join(", ")}
              </p>
            )}
            {workData?.subject_times && (
              <p className="book-detail__sidebar-text">
                <strong>Épocas:</strong>{" "}
                {workData.subject_times.join(", ")}
              </p>
            )}
            {workData?.subject_people && (
              <p className="book-detail__sidebar-text">
                <strong>Personas:</strong>{" "}
                {workData.subject_people.join(", ")}
              </p>
            )}
          </div>

          {Array.isArray(subjects) && subjects.length > 0 && (
            <div className="book-detail__sidebar-card">
              <h3 className="book-detail__sidebar-card-title">Temas</h3>
              <div className="book-detail__subjects">
                {subjects.slice(0, 20).map((subject) => (
                  <span
                    key={subject}
                    className="book-detail__subject-tag"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
