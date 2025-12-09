import { useRentals } from "../hooks/useRentals";

export default function Rentals() {
  const { rentals, extendRental } = useRentals();

  return (
    <div className="container">
      <h2>Mis Libros Alquilados</h2>

      {rentals.length === 0 && <p>No tienes alquileres activos</p>}

      {rentals.map((book) => (
        <div className="card" key={book.key}>
          <h3>{book.title}</h3>
          <p>Fecha devolución: {new Date(book.returnDate).toLocaleDateString()}</p>

          <button className="btn" onClick={() => extendRental(book.key)}>
            Extender 7 días
          </button>
        </div>
      ))}
    </div>
  );
}
