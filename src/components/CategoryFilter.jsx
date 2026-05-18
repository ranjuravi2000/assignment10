const CategoryFilter = ({ category, setCategory }) => {
    return (
        <select
            className="filter-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
        >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home Appliances">Home Appliances</option>
            <option value="Fitness">Fitness</option>
            <option value="Books">Books</option>
        </select>
    );
};

export default CategoryFilter