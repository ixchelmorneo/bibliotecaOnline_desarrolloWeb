import { useEffect, useState } from "react";

export function useRentals() {
  const [rentals, setRentals] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("rentals")) || [];
    setRentals(saved);
  }, []);

  function rentBook(book) {
    const newRental = {
      ...book,
      rentedAt: new Date().toISOString(),
      returnDate: new Date(Date.now() + 7 * 86400000).toISOString()
    };

    const updated = [...rentals, newRental];
    setRentals(updated);
    localStorage.setItem("rentals", JSON.stringify(updated));
  }

  function extendRental(id) {
    const updated = rentals.map((r) =>
      r.key === id
        ? { ...r, returnDate: new Date(Date.now() + 7 * 86400000).toISOString() }
        : r
    );

    setRentals(updated);
    localStorage.setItem("rentals", JSON.stringify(updated));
  }

  return { rentals, rentBook, extendRental };
}
