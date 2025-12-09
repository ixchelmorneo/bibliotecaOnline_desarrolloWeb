import { useParams } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function BookPage() {
  const { id } = useParams();
  const [rentals, setRentals] = useLocalStorage("rentals", []);
  const book = JSON.parse(localStorage.getItem("lastBooks"))
    ?.find(b => b.id === id);

  function rentBook() {
    const newRental = {
      id: Date.now(),
      title: book.title,
      dueDate: "2025-12-10"
    };
    setRentals([...rentals, newRental]);
  }

  return (
    <section className="book-detail">
      <h2 className="book-detail__title">{book.title}</h2>
      <p className="book-detail__author">{book.author}</p>
      <p className="book-detail__desc">{book.description}</p>

      <button className="book-detail__btn" onClick={rentBook}>
        Alquilar
      </button>
    </section>
  );
}

