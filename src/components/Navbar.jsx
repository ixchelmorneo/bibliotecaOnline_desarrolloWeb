// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useBookContext } from "../context/BookContext";
import "./Navbar.css";

export default function Navbar() {
  const { totalItems } = useCart();
  const { categories, setSearchQuery } = useBookContext();

  const hasItems = totalItems > 0;

  return (
    <nav className="navbar">
      <div className="navbar__main">
        <Link className="navbar__main-link" to="/">
          Inicio
        </Link>
       

        <Link
          to="/cart"
          className={
            "navbar__cart-link" +
            (hasItems ? " navbar__cart-link--has-items" : "")
          }
        >
          Carrito
          {hasItems && (
            <span className="navbar__cart-badge">{totalItems}</span>
          )}
        </Link>
      </div>

      <div className="navbar__categories">
        {categories.map((category) => (
          <button
            key={category}
            className="navbar__category-btn"
            type="button"
            onClick={() => setSearchQuery(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </nav>
  );
}
