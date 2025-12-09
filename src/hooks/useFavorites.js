// src/hooks/useFavorites.js
import { useEffect, useState } from "react";

const STORAGE_KEY = "library_favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  /* =========================
     Cargar favoritos al iniciar
  ========================= */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setFavorites(parsed);
        }
      }
    } catch (error) {
      console.error("Error cargando favoritos:", error);
    }
  }, []);

  /* =========================
     Guardar cuando cambian
  ========================= */
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error("Error guardando favoritos:", error);
    }
  }, [favorites]);

  /* =========================
     Helpers
  ========================= */
  const isFavorite = (id) => {
    if (!id) return false;
    const stringId = String(id);
    return favorites.some((item) => item.id === stringId);
  };

  const addFavorite = (book, id) => {
    if (!book || !id) return;
    const stringId = String(id);

    setFavorites((prev) => {
      if (prev.some((item) => item.id === stringId)) {
        return prev;
      }
      return [...prev, { id: stringId, book }];
    });
  };

  const removeFavorite = (id) => {
    if (!id) return;
    const stringId = String(id);
    setFavorites((prev) =>
      prev.filter((item) => item.id !== stringId)
    );
  };

  /**
   * Alterna favorito
   * @returns {boolean} true si quedó como favorito, false si se eliminó
   */
  const toggleFavorite = (book, id) => {
    if (!book || !id) return false;
    const stringId = String(id);

    let nowFavorite = false;

    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === stringId);

      if (exists) {
        nowFavorite = false;
        return prev.filter((item) => item.id !== stringId);
      } else {
        nowFavorite = true;
        return [...prev, { id: stringId, book }];
      }
    });

    return nowFavorite;
  };

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
  };
}
