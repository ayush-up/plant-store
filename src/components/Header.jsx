import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartTotalItems } from '../redux/cartSlice';

const Header = () => {
  const totalItems = useSelector(selectCartTotalItems);

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">GreenLeaf Haven</Link>
        <nav>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/cart" className="cart-link">
            <div className="cart-icon-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <span className="cart-badge">{totalItems}</span>
            </div>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
