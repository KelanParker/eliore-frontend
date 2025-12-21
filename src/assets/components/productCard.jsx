import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaHeart, FaEye } from 'react-icons/fa';
import { CRYSTAL_BEAUTY_IMAGES, getImageWithFallback } from '../../../utils/supabaseStorage';
import { addToCart } from '../../../utils/cart';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success('Added to cart');
  };

  const formatLKR = (value) => {
    const num = Number(value);
    return isFinite(num) ? `LKR ${num.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : `LKR ${value}`;
  };

  const getProductImage = () => {
    if (imgError) {
      // Return a category-specific placeholder if available, otherwise generic
      if (product.category && typeof product.category === 'string' && CRYSTAL_BEAUTY_IMAGES.categories[product.category.toLowerCase()]) {
         return CRYSTAL_BEAUTY_IMAGES.categories[product.category.toLowerCase()];
      }
      return CRYSTAL_BEAUTY_IMAGES.placeholders.product;
    }

    if (product.imageUrl) {
      if (Array.isArray(product.imageUrl) && product.imageUrl.length > 0) {
        return getImageWithFallback(product.imageUrl[0], CRYSTAL_BEAUTY_IMAGES.placeholders.product);
      } else if (typeof product.imageUrl === 'string') {
        return getImageWithFallback(product.imageUrl, CRYSTAL_BEAUTY_IMAGES.placeholders.product);
      }
    }
    
    if (product.images && Array.isArray(product.images) && product.images.length > 0) {
      if (typeof product.images[0] === 'object' && product.images[0].url) {
        return getImageWithFallback(product.images[0].url, CRYSTAL_BEAUTY_IMAGES.placeholders.product);
      } else if (typeof product.images[0] === 'object' && product.images[0].path) {
        const imagePath = product.images[0].path;
        const fullPath = imagePath.startsWith('http') 
          ? imagePath 
          : `${import.meta.env.VITE_BACKEND_URL}/uploads/${imagePath.replace(/^\/+/, '')}`;
        return getImageWithFallback(fullPath, CRYSTAL_BEAUTY_IMAGES.placeholders.product);
      } else if (typeof product.images[0] === 'string') {
        return getImageWithFallback(product.images[0], CRYSTAL_BEAUTY_IMAGES.placeholders.product);
      }
    }
    
    if (product.image) {
      if (typeof product.image === 'object' && product.image.url) {
        return getImageWithFallback(product.image.url, CRYSTAL_BEAUTY_IMAGES.placeholders.product);
      } else if (typeof product.image === 'string') {
        return getImageWithFallback(product.image, CRYSTAL_BEAUTY_IMAGES.placeholders.product);
      }
    }
    
    return CRYSTAL_BEAUTY_IMAGES.placeholders.product;
  };

  // Calculate discount percentage if applicable
  const discount = product.labeledPrice && product.price < product.labeledPrice 
    ? Math.round(((product.labeledPrice - product.price) / product.labeledPrice) * 100) 
    : 0;

  return (
    <div className="group relative">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-2 right-2 z-10 bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold-500 hover:text-white text-gray-600">
          <FaHeart />
        </button>

        <Link to={`/overview/${product.productID}`}>
          <img 
            src={getProductImage()}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {/* Quick Action Buttons */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-black text-white py-2 text-xs font-bold uppercase tracking-wider hover:bg-gold-500 transition-colors flex items-center justify-center gap-2"
          >
            <FaShoppingBag /> Add to Cart
          </button>
          <Link 
            to={`/overview/${product.productID}`}
            className="bg-white text-black p-2 border border-black hover:bg-black hover:text-white transition-colors"
          >
            <FaEye />
          </Link>
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{product.category || 'Beauty'}</p>
        <h3 className="text-sm font-bold text-gray-900 mb-1 group-hover:text-gold-500 transition-colors">
          <Link to={`/overview/${product.productID}`}>{product.name}</Link>
        </h3>
        <div className="flex justify-center items-center gap-2">
          {product.labeledPrice && product.labeledPrice > product.price && (
            <span className="text-xs text-gray-400 line-through">{formatLKR(product.labeledPrice)}</span>
          )}
          <span className="text-sm font-medium text-black">{formatLKR(product.price)}</span>
        </div>
      </div>
    </div>
  );
}
