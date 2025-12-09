// src/components/Cart.jsx
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function Cart() {
  // Desestructuramos con nombres claros
  const cart = useCart();
  const { showToast } = useToast();

  // Si por alguna razón el contexto no está, evitamos romper
  if (!cart) {
    return (
      <div className="container">
        <h1>Tu carrito</h1>
        <p>Error: contexto de carrito no disponible.</p>
      </div>
    );
  }

  // Valores defensivos
  const {
    items: rawItems,
    totalItems: rawTotalItems,
    totalPrice: rawTotalPrice,
    removeFromCart,
    clearCart,
  } = cart;

  const items = Array.isArray(rawItems) ? rawItems : [];
  const totalItems = Number.isFinite(rawTotalItems) ? rawTotalItems : items.length;
  const totalPrice = Number.isFinite(rawTotalPrice) ? rawTotalPrice : 0;

  const handleRemove = (id) => {
    try {
      if (typeof removeFromCart === "function") {
        removeFromCart(id);
        showToast("Libro eliminado del carrito", "warning");
      }
    } catch (err) {
      console.error("Error al eliminar del carrito:", err);
      showToast("Ocurrió un error al eliminar el libro", "error");
    }
  };

  const handleClear = () => {
      console.log("CLICK VACÍAR - items antes:", items);
    try {
      if (!items.length) return;
console.log("Csegundo if:", items);
      if (typeof clearCart === "function") {
        console.log("tercer if", items);
        clearCart();
      }
      showToast("Carrito vaciado correctamente", "info");
    } catch (err) {
      console.error("Error al vaciar carrito:", err);
      showToast("Ocurrió un error al vaciar el carrito", "error");
      showToast("Simulación de vaciar carrito", "info");
    }
  };

  // Carrito vacío
  if (!items.length) {
    return (
      <div className="container">
        <h1>Tu carrito</h1>
        <p>No tienes libros en el carrito.</p>
      </div>
    );
  }

  const safeTotal = Number(totalPrice || 0);

  return (
    <div className="container">
      <h1>Tu carrito</h1>

      <p>
        Libros en el carrito: <strong>{totalItems}</strong>
      </p>

      <div className="cart-actions-top">
        <button className="btn-clear-cart" onClick={handleClear}>
          Vaciar carrito
        </button>
      </div>

      <div className="cart-list">
        {items.map((item) => {
          const { id, book, price, quantity = 1 } = item;

          const title = book?.title || "Sin título";
          const author =
            book?.author_name?.[0] || book?.author || "Autor desconocido";

          const safePrice = Number(price || 0);
          const subtotal = safePrice * quantity;

          return (
            <div key={id} className="cart-item">
              <div className="cart-item-info">
                <h3>{title}</h3>
                <p>{author}</p>
              </div>

              <div className="cart-item-meta">
                <span className="cart-price">
                  ${safePrice.toFixed(2)} MXN
                </span>
                <span className="cart-qty">x{quantity}</span>
                <span className="cart-subtotal">
                  ${subtotal.toFixed(2)} MXN
                </span>

                <button
                  className="btn-remove-item"
                  onClick={() => handleRemove(id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cart-summary">
        <h2>Total a pagar</h2>
        <p className="cart-total">
          ${safeTotal.toFixed(2)} MXN por {totalItems} libro(s)
        </p>
        <button
          className="btn-checkout"
          onClick={() =>
            showToast(
              "Funcionalidad de pago pendiente de implementar",
              "info"
            )
          }
        >
          Proceder al pago
        </button>
      </div>
    </div>
  );
}
