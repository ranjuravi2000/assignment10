const ProductDetails = ({ product }) => {
  if (!product) return null;

  const handleCart = () => {
    console.log("Added to cart:", product.name);
  };

  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <h3>{product.name}</h3>

      <p>Price: ₹{product.price}</p>

      <p>Category: {product.category}</p>

      <p>⭐ {product.rating}</p>

      <button onClick={handleCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails