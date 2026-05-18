const Sort = ({ sortOption, setSortOption }) => {
    return (
        <select
            className="sort-select"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
        >
            <option value="">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Rating</option>
        </select>
    );
};

export default Sort