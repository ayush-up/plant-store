import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import CartItem from '../components/CartItem';
import { selectCartItems, selectCartTotalCost, selectCartTotalItems } from '../redux/cartSlice';

const ShoppingCartPage = () => {
  const cartItems = useSelector(selectCartItems);
  const totalCost = useSelector(selectCartTotalCost);
  const totalItems = useSelector(selectCartTotalItems);

  const handleCheckout = () => {
    alert("Checkout functionality - Coming Soon!");
  };

  return (
    <div className="shopping-cart-page">
      <Header />
      <div className="container cart-container">
        <h1 className="page-title">Your Shopping Cart</h1>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link to="/products">
              <button className="continue-shopping-btn">Continue Shopping</button>
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <p className="cart-summary-text">Total Plants: {totalItems} | Total Cost: ${totalCost.toFixed(2)}</p>
            
            <div className="cart-items-list">
              {cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className="cart-footer">
              <Link to="/products">
                <button className="continue-shopping-btn">Continue Shopping</button>
              </Link>
              <div className="checkout-section">
                 <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCartPage;
