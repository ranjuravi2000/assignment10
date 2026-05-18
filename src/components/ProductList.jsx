import ProductDetails from "./ProductDetails";

const ProductList = ({ products }) => {
    if (products.length === 0) {
        return <h2 className="no-products">No products found</h2>;
    }

    return (
        <div className="product-grid">
            {products.map((product) => (
                <ProductDetails
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    );
};

export default ProductList