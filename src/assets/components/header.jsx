import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaSearch, 
  FaUser, 
  FaHeart, 
  FaShoppingBag, 
  FaBars, 
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaTiktok
} from 'react-icons/fa';
import getCart from '../../../utils/cart';
import { supabase } from '../../../utils/supabaseStorage'; // For auth check if needed

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  // Mock cart count for now, replace with actual logic
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Update cart count from local storage or context
    const updateCartCount = () => {
      const cart = getCart();
      const count = cart.reduce((acc, item) => acc + item.quantity, 0);
      setCartCount(count);
    };
    
    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'SKINCARE', path: '/products?category=skincare' },
    { name: 'HAIRCARE', path: '/products?category=haircare' },
    { name: 'BODY', path: '/products?category=body' },
    { name: 'BRANDS', path: '/brands' },
    { name: 'OFFERS', path: '/offers' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <header className="z-50 w-full font-sans">
      {/* Top Bar - Dark */}
      <div className="hidden px-4 py-2 text-xs text-white bg-black md:block">
        <div className="container flex items-center justify-between mx-auto">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-gold-500" /> +94 77 123 4567
            </span>
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-gold-500" /> info@eliore.com
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="transition-colors hover:text-gold-500"><FaFacebookF /></a>
            <a href="#" className="transition-colors hover:text-gold-500"><FaInstagram /></a>
            <a href="#" className="transition-colors hover:text-gold-500"><FaTiktok /></a>
            <span className="pl-4 ml-2 border-l border-gray-700">LKR</span>
          </div>
        </div>
      </div>

      {/* Main Header - Logo & Icons */}
      <div className={`bg-white transition-all duration-300 border-b border-gray-100 ${isScrolled ? 'py-2' : 'py-6'}`}>
        <div className="container flex items-center justify-between px-4 mx-auto">
          
          {/* Left: Search (Desktop) */}
          <div className="items-center hidden w-1/3 md:flex">
            <div className="relative w-full max-w-xs">
              <input 
                type="text" 
                placeholder="Search for products..." 
                className="w-full py-2 pl-4 pr-10 text-sm transition-colors border border-gray-200 rounded-full bg-gray-50 focus:outline-none focus:border-gold-500"
              />
              <button className="absolute text-gray-400 -translate-y-1/2 right-3 top-1/2 hover:text-gold-500">
                <FaSearch />
              </button>
            </div>
          </div>

          {/* Center: Logo */}
          <div className="flex justify-center w-1/3">
            <Link to="/" className="font-serif text-2xl font-bold tracking-widest text-black md:text-3xl">
              ELIORE<span className="text-gold-500">.</span>
            </Link>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center justify-end w-1/3 space-x-6">
            <Link to="/login" className="flex-col items-center hidden md:flex group">
              <FaUser className="text-xl text-gray-700 transition-colors group-hover:text-gold-500" />
              <span className="text-[10px] uppercase mt-1 text-gray-500 group-hover:text-gold-500">Account</span>
            </Link>
            <Link to="/wishlist" className="relative flex-col items-center hidden md:flex group">
              <FaHeart className="text-xl text-gray-700 transition-colors group-hover:text-gold-500" />
              <span className="text-[10px] uppercase mt-1 text-gray-500 group-hover:text-gold-500">Wishlist</span>
            </Link>
            <Link to="/cart" className="relative flex flex-col items-center group">
              <div className="relative">
                <FaShoppingBag className="text-xl text-gray-700 transition-colors group-hover:text-gold-500" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] uppercase mt-1 text-gray-500 group-hover:text-gold-500 hidden md:block">Cart</span>
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="text-2xl text-gray-800 md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar - Desktop */}
      <div className={`hidden md:block bg-white border-b border-gray-100 ${isScrolled ? 'hidden' : 'block'}`}>
        <div className="container flex justify-center mx-auto">
          <nav className="flex py-4 space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="relative py-2 text-sm font-medium tracking-wide text-gray-800 hover:text-gold-500 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 px-6 pt-20 overflow-y-auto bg-white md:hidden">
          <div className="flex flex-col space-y-6">
            <div className="relative w-full mb-4">
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full py-2 text-lg border-b border-gray-300 focus:outline-none focus:border-gold-500"
              />
              <FaSearch className="absolute right-0 text-gray-400 top-3" />
            </div>
            
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="pb-2 text-lg font-medium text-gray-900 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex flex-col pt-6 space-y-4">
              <Link to="/login" className="flex items-center gap-3 text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                <FaUser /> My Account
              </Link>
              <Link to="/wishlist" className="flex items-center gap-3 text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                <FaHeart /> Wishlist
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
