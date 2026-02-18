import React from 'react';
import { useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../redux/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>${item.price}</p>
      </div>
      <div className="cart-item-actions">
        <div className="quantity-controls">
            <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
        </div>
        <button className="delete-btn" onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
      </div>
      <div className="cart-item-total">
        <p>Total: ${item.price * item.quantity}</p>
      </div>
    </div>
  );
};

export default CartItem;
