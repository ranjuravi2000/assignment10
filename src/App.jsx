import { useState } from "react";
import "./App.css";

import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import FindProduct from "./components/FindProduct";
import CategoryFilter from "./components/CategoryFilter";
import Sort from "./components/Sort";
import ProductList from "./components/ProductList";

import productsData from "./data/products";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");

  // Filter products (search + category)
  let filteredProducts = productsData
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "All" ? true : product.category === category
    );

  // Sorting
  if (sortOption === "low-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOption === "high-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  if (sortOption === "rating") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.rating - a.rating
    );
  }

  return (
    <>
      {/* Navbar */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Controls */}
      <div className="controls">
        <FindProduct search={search} setSearch={setSearch} />

        <CategoryFilter
          category={category}
          setCategory={setCategory}
        />

        <Sort
          sortOption={sortOption}
          setSortOption={setSortOption}
        />
      </div>

      {/* Product List */}
      <ProductList products={filteredProducts} />
    </>
  );
}

export default App