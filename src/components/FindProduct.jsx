const FindProduct = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      className="search"
      placeholder="Search products by name..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      aria-label="Search Products"
    />
  );
};

export default FindProduct