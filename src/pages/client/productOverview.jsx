import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams, useNavigate, Link } from "react-router-dom";
import { BsDash, BsPlus, BsStarFill, BsStarHalf, BsStar, BsTruck, BsShieldCheck, BsArrowLeft, BsHeart } from "react-icons/bs";
import { FaFacebookF, FaTwitter, FaPinterest } from "react-icons/fa";
import Loader from "../../assets/components/loader";
import { addToCart } from "../../../utils/cart";
import { CRYSTAL_BEAUTY_IMAGES, getImageWithFallback } from "../../../utils/supabaseStorage";

export default function ProductOverview() {
    const params = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [status, setStatus] = useState("loading");
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(null);
    
    useEffect(() => {
        if (!params.id) {
            setStatus("error");
            return;
        }

        const fetchProduct = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/products`);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

                const products = await response.json();
                const foundProduct = products.find(p => 
                    p.productID === params.id || 
                    p.productId === params.id || 
                    p._id === params.id
                );
                
                if (foundProduct) {
                    setProduct(foundProduct);
                    const images = getProductImages(foundProduct);
                    if (images.length > 0) setActiveImage(images[0]);
                    setStatus("loaded");
                } else {
                    setStatus("error");
                    toast.error("Product not found");
                }
            } catch (error) {
                console.error("Error fetching product:", error);
                setStatus("error");
            }
        };
        
        fetchProduct();
    }, [params.id]);

    const getProductImages = (prod) => {
        let images = [];
        if (prod.imageUrl) {
            if (Array.isArray(prod.imageUrl)) images = [...images, ...prod.imageUrl];
            else if (typeof prod.imageUrl === 'string') images.push(prod.imageUrl);
        }
        if (prod.images && Array.isArray(prod.images)) {
            prod.images.forEach(img => {
                if (typeof img === 'object' && img.url) images.push(img.url);
                else if (typeof img === 'string') images.push(img);
            });
        }
        if (images.length === 0) images.push(CRYSTAL_BEAUTY_IMAGES.placeholders.product);
        
        return images.map(img => getImageWithFallback(img, CRYSTAL_BEAUTY_IMAGES.placeholders.product));
    };

    const handleQuantityChange = (val) => {
        if (quantity + val >= 1 && quantity + val <= (product.stock || 10)) {
            setQuantity(quantity + val);
        }
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        toast.success(`${quantity} ${product.name} added to cart`);
    };

    if (status === "loading") return <div className="h-screen flex items-center justify-center"><Loader /></div>;
    if (status === "error") return <div className="h-screen flex items-center justify-center">Product not found</div>;

    const productImages = getProductImages(product);

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Breadcrumb */}
            <div className="bg-gray-50 py-4 border-b border-gray-100">
                <div className="container mx-auto px-4 text-xs text-gray-500 uppercase tracking-wide">
                    <Link to="/" className="hover:text-black">Home</Link> / 
                    <Link to="/products" className="hover:text-black mx-1">Products</Link> / 
                    <span className="text-black mx-1">{product.name}</span>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-[3/4] bg-gray-100 overflow-hidden relative group">
                            <img 
                                src={activeImage || productImages[0]} 
                                alt={product.name} 
                                className="w-full h-full object-cover"
                            />
                            {product.isNew && (
                                <span className="absolute top-4 left-4 bg-black text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">New</span>
                            )}
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {productImages.map((img, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => setActiveImage(img)}
                                    className={`w-20 h-24 flex-shrink-0 border-2 transition-all ${activeImage === img ? 'border-gold-500' : 'border-transparent hover:border-gray-300'}`}
                                >
                                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">{product.name}</h1>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex text-gold-500 text-sm">
                                <BsStarFill /><BsStarFill /><BsStarFill /><BsStarFill /><BsStarHalf />
                            </div>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">(12 Reviews)</span>
                        </div>

                        <div className="text-2xl font-medium text-gray-900 mb-8">
                            LKR {Number(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            {product.labeledPrice && product.labeledPrice > product.price && (
                                <span className="ml-4 text-lg text-gray-400 line-through">
                                    LKR {Number(product.labeledPrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </span>
                            )}
                        </div>

                        <p className="text-gray-600 leading-relaxed mb-8">
                            {product.description || "Experience the luxury of Crystal Beauty Clear. This premium product is designed to enhance your natural beauty with high-quality ingredients and expert formulation."}
                        </p>

                        <div className="border-t border-b border-gray-100 py-8 mb-8">
                            <div className="flex items-center gap-6 mb-6">
                                <div className="flex items-center border border-gray-300">
                                    <button 
                                        onClick={() => handleQuantityChange(-1)}
                                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                    >
                                        <BsDash />
                                    </button>
                                    <span className="w-12 text-center font-medium">{quantity}</span>
                                    <button 
                                        onClick={() => handleQuantityChange(1)}
                                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                    >
                                        <BsPlus />
                                    </button>
                                </div>
                                <button 
                                    onClick={handleAddToCart}
                                    className="flex-1 bg-black text-white h-10 px-8 text-sm font-bold uppercase tracking-widest hover:bg-gold-500 transition-colors"
                                >
                                    Add to Cart
                                </button>
                                <button className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-colors">
                                    <BsHeart />
                                </button>
                            </div>
                            
                            <div className="flex gap-4 text-xs text-gray-500 uppercase tracking-wide">
                                <span className="flex items-center gap-2"><BsTruck className="text-lg" /> Free Shipping</span>
                                <span className="flex items-center gap-2"><BsShieldCheck className="text-lg" /> Authentic</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <span className="text-xs font-bold uppercase tracking-wide w-24">Category:</span>
                                <span className="text-xs text-gray-600">{product.category || "Uncategorized"}</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-xs font-bold uppercase tracking-wide w-24">Share:</span>
                                <div className="flex gap-4 text-gray-400">
                                    <a href="#" className="hover:text-black transition-colors"><FaFacebookF /></a>
                                    <a href="#" className="hover:text-black transition-colors"><FaTwitter /></a>
                                    <a href="#" className="hover:text-black transition-colors"><FaPinterest /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
