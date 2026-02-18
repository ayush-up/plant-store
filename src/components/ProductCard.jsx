import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../redux/cartSlice';

const ProductCard = ({ plant }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const isInCart = cartItems.some(item => item.id === plant.id);

  const handleAddToCart = () => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={plant.image} alt={plant.name} className="product-image" />
      </div>
      <div className="product-info">
        <h3>{plant.name}</h3>
        <p className="product-price">${plant.price}</p>
        <button 
          onClick={handleAddToCart} 
          disabled={isInCart}
          className={`add-to-cart-btn ${isInCart ? 'disabled' : ''}`}
        >
          {isInCart ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
