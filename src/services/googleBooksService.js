// src/servicios/googleBooksService.js
export const googleBooksService = {
  async searchBooks(query, maxResults = 12, startIndex = 0) {
    try {
      console.log('Fetching books with params:', { query, maxResults, startIndex }); // DEBUG
      
      const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=${maxResults}&startIndex=${startIndex}&langRestrict=es`;
      
      console.log('Request URL:', url); // DEBUG
      
      const response = await fetch(url);
      
      console.log('Response status:', response.status); // DEBUG
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('API Response data:', data); // DEBUG
      
      return data;
    } catch (error) {
      console.error('Error in googleBooksService.searchBooks:', error);
      // Retornar un objeto con estructura esperada incluso en error
      return { items: [], totalItems: 0 };
    }
  },

  async getBookById(bookId) {
    try {
      const url = `https://www.googleapis.com/books/v1/volumes/${bookId}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting book by ID:', error);
      throw error;
    }
  }
};