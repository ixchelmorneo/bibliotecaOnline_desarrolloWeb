// src/components/Header.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useBookContext } from "../context/BookContext";
import "./Header.css";

export default function Header() {
  const { user, logout } = useAuth();
  const { categories, searchBooks } = useBookContext();

  const handleCategoryClick = (category) => {
    // lanzamos la búsqueda con esa categoría
    searchBooks(category);
  };

  return (
    <header className="header">
      {/* Top: logo + sesión */}
      <div className="header__top">
        <h2 className="header__logo">Biblioteca Online</h2>

        <div className="header__session">
          {user ? (
            <>
              <span className="header__user">Hola, {user.email}</span>
              <button
                type="button"
                className="header__logout"
                onClick={logout}
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link className="header__link" to="/login">
                Login
              </Link>
              <Link className="header__link" to="/register">
                Registro
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Navbar principal */}
      <nav className="header__navbar">
        <Link className="header__nav-link" to="/">
          Inicio
        </Link>
       
        <Link
          className="header__nav-link header__nav-link--cart"
          to="/cart"
        >
          Carrito
        </Link>
      </nav>

      {/* Filtros de categorías 
      <div className="header__categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="header__category-btn"
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>*/}
    </header>
  );
}
