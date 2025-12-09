// src/services/rentService.js

// Simulación de base de datos local para alquilados
let rentedBooks = [];

// Función para alquilar un libro
export const rentBook = (bookId, userId) => {
  if (!bookId || !userId) return false;
  if (rentedBooks.find(r => r.bookId === bookId && r.userId === userId)) {
    return false; // Ya alquilado por el mismo usuario
  }
  rentedBooks.push({ bookId, userId, date: new Date() });
  return true;
};

// Función para verificar si el libro ya está alquilado por el usuario
export const isBookRented = (bookId, userId) => {
  return rentedBooks.some(r => r.bookId === bookId && r.userId === userId);
};
