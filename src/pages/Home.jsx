import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Carousel from '../components/Carousel';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products?limit=8')
            .then((res) => res.json())
            .then((data) => {
                setFeaturedProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching products:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="home-page">
            <Carousel />

            <section className="featured-section container">
                <div className="section-header">
                    <h2>Featured Products</h2>
                    <Link to="/products" className="view-all-btn">View All Products</Link>
                </div>

                {loading ? (
                    <div className="loading">Loading featured products...</div>
                ) : (
                    <div className="products-grid">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
