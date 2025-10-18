'use client';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem } from '../redux/slices/cartSlice';
import Link from 'next/link';
import './cart.css';

export default function CartPage() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  const removeFromCartHandler = (id) => {
    dispatch(removeItem(id));
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.price, 0);
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart</h1>
      
      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some delicious items from our menu!</p>
          <Link href="/menu">
            <button className="browse-menu-btn">Browse Menu</button>
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-grid">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image-wrapper">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="cart-item-image"
                  />
                </div>
                <div className="cart-item-details">
                  <h2 className="cart-item-name">{item.name}</h2>
                  <p className="cart-item-price">₹{item.price}</p>
                </div>
                <button 
                  onClick={() => removeFromCartHandler(item.id)}
                  className="remove-btn"
                  title="Remove from cart"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-content">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{getTotalPrice()}</span>
              </div>
              <div className="summary-row">
                <span>Tax (5%):</span>
                <span>₹{Math.round(getTotalPrice() * 0.05)}</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>₹{getTotalPrice() + Math.round(getTotalPrice() * 0.05)}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
