// src/context/CartContext.jsx
import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  return ctx;
};

const getBookId = (book) => {
  if (!book) return "no-id";

  if (book.workId) return String(book.workId);

  if (book.key?.startsWith("/works/")) {
    return book.key.replace("/works/", "");
  }

  if (book.id) return String(book.id);

  if (Array.isArray(book.isbn) && book.isbn[0]) {
    return String(book.isbn[0]);
  }

  return "no-id";
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const addToCart = (book) => {
    if (!book) return;

    const id = getBookId(book);

    setItems((prev) => {
      if (prev.some((item) => item.id === id)) return prev;

      const price = book.price ?? 50;

      return [
        ...prev,
        {
          id,
          book,
          quantity: 1,
          price,
        },
      ];
    });
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]); 
  };

  const isInCart = (id) => {
    if (!id) return false;
    return items.some((item) => item.id === String(id));
  };

  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + (item.quantity ?? 1), 0),
    [items]
  );

  const totalPrice = useMemo(
    () =>
      items.reduce(
        (acc, item) => acc + (item.price ?? 0) * (item.quantity ?? 1),
        0
      ),
    [items]
  );

  const value = {
    items,
    addToCart,
    removeFromCart,
    clearCart,     // 👈 que esté aquí
    isInCart,
    totalItems,
    totalPrice,
    isProcessing,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
