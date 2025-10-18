'use client';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/slices/cartSlice';
import './menu.css';

const products = [
  {
    id: 1,
    name: 'Cold Coffee',
    price: 250,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREDsqgAbAe8PW6jDzstosUPkPu7x5OYofNeQ&s',
    description: 'Refreshing cold brew with ice',
  },
  {
    id: 2,
    name: 'Croissant',
    price: 300,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThSO0Sde6eVBareyFkcpLrRha-T7ETUdgtAA&s',
    description: 'Buttery and flaky pastry',
  },
  {
    id: 3,
    name: 'Donut',
    price: 100,
    image: 'https://thefirstyearblog.com/wp-content/uploads/2020/10/chocolate-donuts-Square2.png',
    description: 'Sweet chocolate glazed donut',
  },
  {
    id: 4,
    name: 'Cappuccino',
    price: 450,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1dvhVoqnlqgtlyCIVyO3Mn0yX_6nJrOrkz7QipF3w8rLKpr1smaFGIFS7fApMnBXfzus&usqp=CAU',
    description: 'Classic Italian coffee with foam',
  },
  {
    id: 5,
    name: 'Americano',
    price: 280,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLxqxOFgYc53-EcKnfukTtlPe4jFkpgD0HQw&s',
    description: 'espresso blended with hot water',
  },

];

export default function MenuPage() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  const addToCartHandler = (product) => {
    dispatch(addItem(product));
    alert(`${product.name} added to cart!`);
  };

  const isInCart = (productId) => {
    return items.some(item => item.id === productId);
  };

  return (
    <div className="menu-container">
      <h1 className="menu-title">Caffeinated's menu </h1>
      <p className="menu-subtitle">Delicious treats made fresh daily</p>
      
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-wrapper">
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-image"
              />
            </div>
            <div className="product-info">
              <h2 className="product-name">{product.name}</h2>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">₹{product.price}</span>
                <button 
                  onClick={() => addToCartHandler(product)}
                  className={`add-to-cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`}
                >
                  {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
