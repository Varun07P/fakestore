import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardName: '',
        cardNumber: '',
        expDate: '',
        cvv: ''
    });

    if (cart.length === 0) {
        navigate('/');
        return null;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate order processing
        alert('Order placed successfully! Thank you for shopping with us.');
        clearCart();
        navigate('/');
    };

    return (
        <div className="checkout-page container">
            <h2>Checkout</h2>
            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={handleSubmit}>
                    <div className="form-section">
                        <h3>Shipping Information</h3>
                        <div className="form-row">
                            <input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                required
                                value={formData.firstName}
                                onChange={handleChange}
                            />
                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                required
                                value={formData.lastName}
                                onChange={handleChange}
                            />
                        </div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <input
                            type="text"
                            name="address"
                            placeholder="Address"
                            required
                            value={formData.address}
                            onChange={handleChange}
                        />
                        <div className="form-row">
                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                required
                                value={formData.city}
                                onChange={handleChange}
                            />
                            <input
                                type="text"
                                name="zip"
                                placeholder="ZIP Code"
                                required
                                value={formData.zip}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Payment Details</h3>
                        <input
                            type="text"
                            name="cardName"
                            placeholder="Name on Card"
                            required
                            value={formData.cardName}
                            onChange={handleChange}
                        />
                        <input
                            type="text"
                            name="cardNumber"
                            placeholder="Card Number"
                            required
                            value={formData.cardNumber}
                            onChange={handleChange}
                        />
                        <div className="form-row">
                            <input
                                type="text"
                                name="expDate"
                                placeholder="MM/YY"
                                required
                                value={formData.expDate}
                                onChange={handleChange}
                            />
                            <input
                                type="text"
                                name="cvv"
                                placeholder="CVV"
                                required
                                value={formData.cvv}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button type="submit" className="place-order-btn">Place Order</button>
                </form>

                <div className="order-summary">
                    <h3>Your Order</h3>
                    <div className="order-items">
                        {cart.map((item) => (
                            <div key={item.id} className="order-item">
                                <span>{item.title} (x{item.quantity})</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="order-total">
                        <span>Total</span>
                        <span>${getCartTotal().toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
