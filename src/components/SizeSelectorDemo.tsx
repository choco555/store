import React, { useState } from 'react';
import ProductPage from './ProductPage';
import CompactSizeSelector from './CompactSizeSelector';
import './SizeSelectorDemo.css';

const SizeSelectorDemo: React.FC = () => {
  const [selectedStyle, setSelectedStyle] = useState<'individual' | 'compact'>('individual');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleStyleChange = (style: 'individual' | 'compact') => {
    if (style !== selectedStyle) {
      setIsTransitioning(true);
      setTimeout(() => {
        setSelectedStyle(style);
        setSelectedSize(null); // Reset size selection when switching styles
        setIsTransitioning(false);
      }, 300);
    }
  };

  return (
    <div className="demo-container">
      <div className="demo-header">
        <h1>Size Selector Demo</h1>
        <p>Choose between individual size buttons or compact range display</p>
        
        <div className="style-selector">
          <button
            className={`style-btn ${selectedStyle === 'individual' ? 'active' : ''}`}
            onClick={() => handleStyleChange('individual')}
          >
            Individual Sizes
          </button>
          <button
            className={`style-btn ${selectedStyle === 'compact' ? 'active' : ''}`}
            onClick={() => handleStyleChange('compact')}
          >
            Compact Ranges
          </button>
        </div>
      </div>

      <div className={`demo-content ${isTransitioning ? 'transitioning' : ''}`}>
        {selectedStyle === 'individual' ? (
          <ProductPage productName="Premium Athletic Shoes" />
        ) : (
          <div className="compact-demo">
            <h2>Premium Athletic Shoes</h2>
            <CompactSizeSelector 
              onSizeSelect={setSelectedSize}
              selectedSize={selectedSize}
            />
            
            {/* Quantity and Add to Cart for compact version */}
            <div className="purchase-section">
              <div className="quantity-selector">
                <button 
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="quantity-display">{quantity} Pair{quantity > 1 ? 's' : ''}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(1)}
                >
                  +
                </button>
              </div>
              
              <button 
                className="add-to-cart-btn"
                disabled={!selectedSize}
              >
                Add to Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SizeSelectorDemo;
