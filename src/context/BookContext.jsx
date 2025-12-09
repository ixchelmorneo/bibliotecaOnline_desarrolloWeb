// src/context/BookContext.jsx
import React, { createContext, useContext, useState } from "react";

const BookContext = createContext(null);

export const useBookContext = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error("useBookContext debe usarse dentro de BookProvider");
  }
  return context;
};

export const BookProvider = ({ children }) => {
  // Texto de búsqueda compartido entre Navbar, SearchBar y Browse
  const [searchQuery, setSearchQuery] = useState("harry potter");

  // Categorías fijas
  const categories = [
    "Ficción",
    "Fantasía",
    "Ciencia Ficción",
    "Misterio",
    "romance",
    "Biografía",
    "Historia",
    "Ciencia",
    "Tecnología",
    "Arte",
  ];

  const value = {
    searchQuery,
    setSearchQuery,
    categories,
  };

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
};

