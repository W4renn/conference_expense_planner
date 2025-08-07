import React from 'react';
import './Venue.css';
import type { ProductSectionProps } from './ProductSectionProps';

const Venue: React.FC<ProductSectionProps> = ({ products, onAdd, onMinus }) => {
  return (
    <div className="app-container">
      {products.map(product => (
        <div className="card" key={product.id}>
          <h4 className="product-title">{product.title}</h4>
          {product.imgURL && <img src={product.imgURL} alt={product.title} className="product-image" />}
          <p className="product-description">{product.description}</p>
          <p className="product-price">₱{product.price.toLocaleString()}</p>
          <div className="quantity-control">
            <button onClick={() => onMinus(product.id)} className="qty-button">−</button>
            <p className="quantity-value">{product.quantity}</p>
            <button onClick={() => onAdd(product.id)} className="qty-button">+</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Venue;
