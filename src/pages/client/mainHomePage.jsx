import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaShippingFast, FaShieldAlt, FaHeadset, FaUndo } from 'react-icons/fa';
import { CRYSTAL_BEAUTY_IMAGES } from '../../../utils/supabaseStorage';
import ProductCard from '../../assets/components/productCard';

export default function MainHomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    
    // Mock Data - Replace with Supabase fetch
    const heroSlides = [
        {
            id: 1,
            title: "RADIANCE REDEFINED",
            subtitle: "Discover the new collection",
            image: CRYSTAL_BEAUTY_IMAGES.hero.hero1,
            cta: "SHOP NOW",
            link: "/products"
        },
        {
            id: 2,
            title: "NATURAL ELEGANCE",
            subtitle: "Pure ingredients for pure beauty",
            image: CRYSTAL_BEAUTY_IMAGES.hero.hero2,
            cta: "EXPLORE",
            link: "/products"
        }
    ];

    const categories = [
        { name: "Skincare", image: CRYSTAL_BEAUTY_IMAGES.categories.skincare, link: "/products?category=skincare" },
        { name: "Haircare", image: CRYSTAL_BEAUTY_IMAGES.categories.haircare, link: "/products?category=haircare" },
        { name: "Makeup", image: CRYSTAL_BEAUTY_IMAGES.categories.makeup, link: "/products?category=makeup" },
        { name: "Body", image: CRYSTAL_BEAUTY_IMAGES.categories.body, link: "/products?category=body" },
        { name: "Fragrance", image: CRYSTAL_BEAUTY_IMAGES.categories.fragrance, link: "/products?category=fragrance" },
    ];

    const features = [
        { icon: <FaShippingFast />, title: "Islandwide Delivery", text: "Fast & Secure" },
        { icon: <FaShieldAlt />, title: "100% Authentic", text: "Guaranteed Original" },
        { icon: <FaHeadset />, title: "24/7 Support", text: "Dedicated Support" },
        { icon: <FaUndo />, title: "Easy Returns", text: "Hassle-free Policy" },
    ];

    // Mock Products
    const newArrivals = [
        { productID: 1, name: "Radiance Serum", price: 4500, imageUrl: CRYSTAL_BEAUTY_IMAGES.products.serum, category: "Skincare" },
        { productID: 2, name: "Velvet Lipstick", price: 2200, imageUrl: CRYSTAL_BEAUTY_IMAGES.products.lipBalm, category: "Makeup" },
        { productID: 3, name: "Hydrating Mask", price: 1800, imageUrl: CRYSTAL_BEAUTY_IMAGES.products.faceMask, category: "Skincare" },
        { productID: 4, name: "Luxury Cream", price: 3200, imageUrl: CRYSTAL_BEAUTY_IMAGES.products.moisturizer, category: "Skincare" },
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [heroSlides.length]);

    return (
        <div className="font-sans text-gray-900">
            {/* Hero Section */}
            <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden bg-gray-100">
                {heroSlides.map((slide, index) => (
                    <div 
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <div className="text-center text-white px-4 animate-fade-in-up">
                                <p className="text-sm md:text-lg tracking-[0.2em] mb-4 uppercase">{slide.subtitle}</p>
                                <h1 className="text-4xl md:text-7xl font-serif font-bold mb-8 tracking-wide">{slide.title}</h1>
                                <Link 
                                    to={slide.link}
                                    className="inline-block border-2 border-white text-white px-8 py-3 text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                                >
                                    {slide.cta}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* Slider Dots */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
                    {heroSlides.map((_, index) => (
                        <button 
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'}`}
                        />
                    ))}
                </div>
            </div>

            {/* Features Bar */}
            <div className="bg-white py-10 border-b border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="flex flex-col items-center text-center group">
                                <div className="text-3xl text-gray-400 mb-3 group-hover:text-gold-500 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-sm font-bold uppercase tracking-wide mb-1">{feature.title}</h3>
                                <p className="text-xs text-gray-500">{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Shop by Category */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold mb-3">Shop by Category</h2>
                        <div className="w-16 h-0.5 bg-gold-500 mx-auto"></div>
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                        {categories.map((cat, index) => (
                            <Link key={index} to={cat.link} className="group flex flex-col items-center">
                                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 transition-transform duration-300 group-hover:scale-105 group-hover:border-gold-500">
                                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-sm font-bold uppercase tracking-wide group-hover:text-gold-500 transition-colors">{cat.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* New Arrivals */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h2 className="text-3xl font-serif font-bold mb-2">New Arrivals</h2>
                            <p className="text-gray-500 text-sm">The latest additions to our collection</p>
                        </div>
                        <Link to="/products" className="hidden md:flex items-center text-sm font-bold uppercase tracking-wide hover:text-gold-500 transition-colors">
                            View All <FaArrowRight className="ml-2" />
                        </Link>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                        {newArrivals.map((product) => (
                            <ProductCard key={product.productID} product={product} />
                        ))}
                    </div>
                    
                    <div className="mt-10 text-center md:hidden">
                        <Link to="/products" className="inline-block border border-black px-8 py-3 text-sm uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>

            {/* Promotional Banner */}
            <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <img src={CRYSTAL_BEAUTY_IMAGES.hero.hero3} alt="Background" className="w-full h-full object-cover" />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="text-gold-500 text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Special Offer</span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Summer Glow Collection</h2>
                    <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">Get that perfect summer radiance with our curated selection of bronzers, highlighters, and hydrating mists.</p>
                    <Link to="/products" className="inline-block bg-white text-black px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gold-500 hover:text-white transition-colors">
                        Shop Collection
                    </Link>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-16 bg-gold-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl font-serif font-bold mb-4">Join Our Newsletter</h2>
                    <p className="text-gray-600 mb-8">Subscribe to receive updates, access to exclusive deals, and more.</p>
                    <div className="max-w-md mx-auto flex">
                        <input 
                            type="email" 
                            placeholder="Enter your email address" 
                            className="flex-1 bg-white border border-gray-300 px-4 py-3 focus:outline-none focus:border-gold-500"
                        />
                        <button className="bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
