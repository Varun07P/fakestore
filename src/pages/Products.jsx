import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [priceRange, setPriceRange] = useState(1000);

    useEffect(() => {
        setLoading(true);
        fetch('https://fakestoreapi.com/products')
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setFilteredProducts(data);

                // Extract unique categories
                const uniqueCategories = ['all', ...new Set(data.map(item => item.category))];
                setCategories(uniqueCategories);

                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching products:", err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        let result = products;

        if (selectedCategory !== 'all') {
            result = result.filter(product => product.category === selectedCategory);
        }

        result = result.filter(product => product.price <= priceRange);

        setFilteredProducts(result);
    }, [selectedCategory, priceRange, products]);

    return (
        <div className="products-page container">
            <div className="products-layout">
                <aside className="filters-sidebar">
                    <h3>Filters</h3>

                    <div className="filter-group">
                        <h4>Category</h4>
                        <div className="category-list">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category.charAt(0).toUpperCase() + category.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Max Price: ${priceRange}</h4>
                        <input
                            type="range"
                            min="0"
                            max="1000"
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                            className="price-range"
                        />
                    </div>
                </aside>

                <main className="products-main">
                    <div className="products-header">
                        <h2>All Products</h2>
                        <p>{filteredProducts.length} items found</p>
                    </div>

                    {loading ? (
                        <div className="loading">Loading products...</div>
                    ) : (
                        <div className="products-grid">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Products;
