import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';
import './ProductPage.css';

interface SizeOption {
  id: string;
  label: string;
  value: string;
  available: boolean;
  gender?: 'men' | 'women' | 'unisex';
}

interface ProductPageProps {
  productName?: string;
  sizes?: SizeOption[];
}

const ProductPage: React.FC<ProductPageProps> = ({ 
  productName = "Sample Product",
  sizes = defaultSizes 
}) => {
  const [selectedGender, setSelectedGender] = useState<'men' | 'women'>('men');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleGenderChange = (gender: 'men' | 'women') => {
    setSelectedGender(gender);
    setSelectedSize(null); // Reset size selection when changing gender
  };

  const handleSizeSelect = (sizeId: string) => {
    setSelectedSize(sizeId);
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (!selectedSize) return;
    
    setIsAddingToCart(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsAddingToCart(false);
    setShowSuccess(true);
    
    // Reset success state after animation
    setTimeout(() => {
      setShowSuccess(false);
    }, 600);
  };

  const filteredSizes = sizes.filter(size => 
    !size.gender || size.gender === selectedGender || size.gender === 'unisex'
  );

  return (
    <div className="product-page">
      <div className="product-info">
        <h1 className="product-title">{productName}</h1>
        
        {/* Gender Selection */}
        <div className="gender-selection">
          <button
            className={`gender-btn ${selectedGender === 'men' ? 'selected' : ''}`}
            onClick={() => handleGenderChange('men')}
          >
            Men's
          </button>
          <button
            className={`gender-btn ${selectedGender === 'women' ? 'selected' : ''}`}
            onClick={() => handleGenderChange('women')}
          >
            Women's
          </button>
        </div>

        {/* Size Selection */}
        <div className="size-selection">
          <h3 className="size-title">Choose Your Size:</h3>
          <div className="size-grid">
            {filteredSizes.map((size) => (
              <button
                key={size.id}
                className={`size-btn ${selectedSize === size.id ? 'selected' : ''} ${!size.available ? 'unavailable' : ''}`}
                onClick={() => size.available && handleSizeSelect(size.id)}
                disabled={!size.available}
              >
                {size.label}
              </button>
            ))}
          </div>
          <a href="#" className="size-guide-link">
            📏 Size Guide
          </a>
        </div>

        {/* Quantity and Add to Cart */}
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
            className={`add-to-cart-btn ${showSuccess ? 'success' : ''}`}
            disabled={!selectedSize || isAddingToCart}
            onClick={handleAddToCart}
          >
            {isAddingToCart ? (
              <>
                <LoadingSpinner size="small" color="white" />
                <span style={{ marginLeft: '8px' }}>Adding...</span>
              </>
            ) : showSuccess ? (
              '✓ Added!'
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Default sizes data - you can customize this
const defaultSizes: SizeOption[] = [
  // Women's sizes
  { id: 'w-5', label: '5', value: '5', available: true, gender: 'women' },
  { id: 'w-5.5', label: '5.5', value: '5.5', available: true, gender: 'women' },
  { id: 'w-6', label: '6', value: '6', available: true, gender: 'women' },
  { id: 'w-6.5', label: '6.5', value: '6.5', available: true, gender: 'women' },
  { id: 'w-7', label: '7', value: '7', available: true, gender: 'women' },
  { id: 'w-7.5', label: '7.5', value: '7.5', available: true, gender: 'women' },
  { id: 'w-8', label: '8', value: '8', available: true, gender: 'women' },
  { id: 'w-8.5', label: '8.5', value: '8.5', available: true, gender: 'women' },
  { id: 'w-9', label: '9', value: '9', available: true, gender: 'women' },
  { id: 'w-9.5', label: '9.5', value: '9.5', available: true, gender: 'women' },
  { id: 'w-10', label: '10', value: '10', available: true, gender: 'women' },
  { id: 'w-10.5', label: '10.5', value: '10.5', available: true, gender: 'women' },
  { id: 'w-11', label: '11', value: '11', available: true, gender: 'women' },
  { id: 'w-11.5', label: '11.5', value: '11.5', available: true, gender: 'women' },
  { id: 'w-12', label: '12', value: '12', available: true, gender: 'women' },
  { id: 'w-12.5', label: '12.5', value: '12.5', available: true, gender: 'women' },
  
  // Men's sizes
  { id: 'm-6', label: '6', value: '6', available: true, gender: 'men' },
  { id: 'm-6.5', label: '6.5', value: '6.5', available: true, gender: 'men' },
  { id: 'm-7', label: '7', value: '7', available: true, gender: 'men' },
  { id: 'm-7.5', label: '7.5', value: '7.5', available: true, gender: 'men' },
  { id: 'm-8', label: '8', value: '8', available: true, gender: 'men' },
  { id: 'm-8.5', label: '8.5', value: '8.5', available: true, gender: 'men' },
  { id: 'm-9', label: '9', value: '9', available: true, gender: 'men' },
  { id: 'm-9.5', label: '9.5', value: '9.5', available: true, gender: 'men' },
  { id: 'm-10', label: '10', value: '10', available: true, gender: 'men' },
  { id: 'm-10.5', label: '10.5', value: '10.5', available: true, gender: 'men' },
  { id: 'm-11', label: '11', value: '11', available: true, gender: 'men' },
  { id: 'm-11.5', label: '11.5', value: '11.5', available: true, gender: 'men' },
  { id: 'm-12', label: '12', value: '12', available: true, gender: 'men' },
  { id: 'm-12.5', label: '12.5', value: '12.5', available: true, gender: 'men' },
  { id: 'm-13', label: '13', value: '13', available: true, gender: 'men' },
  { id: 'm-13.5', label: '13.5', value: '13.5', available: true, gender: 'men' },
  { id: 'm-14', label: '14', value: '14', available: true, gender: 'men' },
  { id: 'm-15', label: '15', value: '15', available: true, gender: 'men' },
  { id: 'm-16', label: '16', value: '16', available: true, gender: 'men' },
  { id: 'm-17', label: '17', value: '17', available: true, gender: 'men' },
  { id: 'm-18', label: '18', value: '18', available: true, gender: 'men' },
  
  // Some unavailable sizes for demonstration
  { id: 'w-4.5', label: '4.5', value: '4.5', available: false, gender: 'women' },
  { id: 'm-14.5', label: '14.5', value: '14.5', available: false, gender: 'men' },
];

export default ProductPage;
