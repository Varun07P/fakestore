import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-wrapper">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>FakeStore</h2>
            <p>Your go-to marketplace for amazing deals on quality products</p>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h5>Shop</h5>
              <a href="/">Browse Products</a>
              <a href="/deals">Deals</a>
              <a href="/categories">Categories</a>
            </div>

            <div className="link-group">
              <h5>Support</h5>
              <a href="/help">Help Center</a>
              <a href="/contact">Contact Us</a>
              <a href="/track">Track Order</a>
            </div>

            <div className="link-group">
              <h5>Company</h5>
              <a href="/about">About FakeStore</a>
              <a href="/careers">Careers</a>
              <a href="/blog">Blog</a>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="copyright">&copy; {currentYear} FakeStore. All rights reserved.</p>
          <div className="footer-legal">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/cookies">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;