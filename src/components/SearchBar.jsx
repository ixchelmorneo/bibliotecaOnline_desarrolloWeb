export default function SearchBar({ setQuery }) {
  return (
    <input
      type="text"
      className="search"
      placeholder="Buscar por nombre, autor o ISBN..."
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
