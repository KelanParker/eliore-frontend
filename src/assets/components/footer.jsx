import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterest, FaTiktok } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-20 pb-10 font-sans border-t border-gray-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-serif font-bold tracking-widest text-white">
              ELIORE<span className="text-gold-500">.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Your destination for premium beauty. We curate the finest skincare, makeup, and haircare products to enhance your natural radiance.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-white transition-all duration-300"><FaFacebookF /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-white transition-all duration-300"><FaInstagram /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-white transition-all duration-300"><FaTiktok /></a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/products?category=skincare" className="hover:text-white hover:pl-2 transition-all duration-300">Skincare</Link></li>
              <li><Link to="/products?category=makeup" className="hover:text-white hover:pl-2 transition-all duration-300">Makeup</Link></li>
              <li><Link to="/products?category=haircare" className="hover:text-white hover:pl-2 transition-all duration-300">Haircare</Link></li>
              <li><Link to="/products?category=body" className="hover:text-white hover:pl-2 transition-all duration-300">Body & Bath</Link></li>
              <li><Link to="/products?new=true" className="hover:text-white hover:pl-2 transition-all duration-300">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Information Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Information</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white hover:pl-2 transition-all duration-300">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white hover:pl-2 transition-all duration-300">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-white hover:pl-2 transition-all duration-300">FAQs</Link></li>
              <li><Link to="/shipping" className="hover:text-white hover:pl-2 transition-all duration-300">Shipping & Returns</Link></li>
              <li><Link to="/privacy" className="hover:text-white hover:pl-2 transition-all duration-300">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex flex-col">
                <span className="text-white font-medium mb-1">Address</span>
                <span>123 Beauty Lane, Colombo 07, Sri Lanka</span>
              </li>
              <li className="flex flex-col">
                <span className="text-white font-medium mb-1">Phone</span>
                <span>+94 77 123 4567</span>
              </li>
              <li className="flex flex-col">
                <span className="text-white font-medium mb-1">Email</span>
                <span>info@eliore.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {currentYear} ELIORE. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
