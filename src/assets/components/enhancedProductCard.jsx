import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaEye } from 'react-icons/fa';
import { CRYSTAL_BEAUTY_IMAGES, getImageWithFallback, getOptimizedImageUrl, buildSrcSet } from '../../../utils/supabaseStorage';

export default function EnhancedProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatLKR = (value) => {
    const num = Number(value);
    return isFinite(num) ? `LKR ${num.toFixed(2)}` : `LKR ${value}`;
  };

  const getProductImage = () => {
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

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    console.log('Added to cart:', product);
  };

  return (
    <div className="group relative w-full">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}
        <img
          src={getOptimizedImageUrl(getProductImage(), { width: 480, height: 480, quality: 70 })}
          srcSet={buildSrcSet(getProductImage(), [240, 360, 480, 720, 960], { quality: 60 })}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.labeledPrice > product.price && (
            <span className="bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
              Sale
            </span>
          )}
          {product.isNew && (
            <span className="bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-widest border border-black">
              New
            </span>
          )}
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/90 backdrop-blur-sm border-t border-gray-100 flex justify-between items-center">
          <button 
            onClick={handleAddToCart}
            className="text-xs font-bold uppercase tracking-widest hover:text-gray-600 transition-colors"
          >
            Add to Cart
          </button>
          <div className="flex gap-3 text-gray-600">
            <button onClick={handleWishlistToggle} className="hover:text-black transition-colors">
              <FaHeart className={isWishlisted ? "text-black" : ""} />
            </button>
            <Link to={`/overview/${product.productID}`} className="hover:text-black transition-colors">
              <FaEye />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-4 text-center space-y-1">
        <h3 className="text-sm font-medium text-gray-900 font-serif tracking-wide">
          <Link to={`/overview/${product.productID}`}>
            {product.name}
          </Link>
        </h3>
        <p className="text-xs text-gray-500 uppercase tracking-wider">{product.category}</p>
        <div className="flex justify-center items-center gap-2 text-sm">
          <span className="font-medium text-black">{formatLKR(product.price)}</span>
          {product.labeledPrice && product.labeledPrice > product.price && (
            <span className="text-gray-400 line-through text-xs">{formatLKR(product.labeledPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
