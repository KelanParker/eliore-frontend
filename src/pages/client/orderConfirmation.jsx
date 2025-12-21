import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { FaCheckCircle } from 'react-icons/fa';

export default function OrderConfirmation() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const orderDetails = location.state?.orderDetails || {
        orderNumber: Math.floor(Math.random() * 1000000),
        items: [],
        total: 0,
        shippingInfo: {
            firstName: 'Guest',
            lastName: 'User',
            email: 'guest@example.com',
            phone: 'N/A',
            address: 'N/A',
            city: 'N/A',
            country: 'Sri Lanka'
        }
    };

    const orderDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
    const deliveryDate = estimatedDelivery.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="min-h-screen pt-24 pb-16 bg-white">
            <div className="container max-w-4xl px-4 mx-auto md:px-8">
                {/* Success Header */}
                <div className="mb-16 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 mb-6 border-2 border-black rounded-full">
                        <FaCheckCircle className="text-4xl text-black" />
                    </div>
                    <h1 className="mb-4 font-serif text-4xl md:text-5xl">Order Confirmed</h1>
                    <p className="text-lg text-gray-500">Thank you for your purchase. Your order has been successfully placed.</p>
                    <p className="mt-4 text-sm font-bold">ORDER #{orderDetails.orderNumber}</p>
                </div>

                <div className="grid grid-cols-1 gap-12 mb-16 md:grid-cols-2">
                    {/* Order Details */}
                    <div>
                        <h2 className="pb-2 mb-6 font-serif text-2xl border-b border-gray-200">Order Details</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between py-2 border-b border-gray-100">
                                <span className="text-gray-500">Order Date</span>
                                <span className="font-medium">{orderDate}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                                <span className="text-gray-500">Estimated Delivery</span>
                                <span className="font-medium">{deliveryDate}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                                <span className="text-gray-500">Payment Method</span>
                                <span className="font-medium">Cash on Delivery</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-100">
                                <span className="text-gray-500">Shipping Method</span>
                                <span className="font-medium">Standard Shipping</span>
                            </div>
                        </div>
                    </div>

                    {/* Customer Details */}
                    <div>
                        <h2 className="pb-2 mb-6 font-serif text-2xl border-b border-gray-200">Customer Information</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="mb-2 text-xs font-bold tracking-widest text-gray-500 uppercase">Shipping Address</h3>
                                <p className="text-sm leading-relaxed">
                                    {orderDetails.shippingInfo.firstName} {orderDetails.shippingInfo.lastName}<br />
                                    {orderDetails.shippingInfo.address}<br />
                                    {orderDetails.shippingInfo.city}, {orderDetails.shippingInfo.postalCode}<br />
                                    {orderDetails.shippingInfo.country}
                                </p>
                            </div>
                            <div>
                                <h3 className="mb-2 text-xs font-bold tracking-widest text-gray-500 uppercase">Contact Info</h3>
                                <p className="text-sm leading-relaxed">
                                    {orderDetails.shippingInfo.email}<br />
                                    {orderDetails.shippingInfo.phone}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Items */}
                <div className="mb-16">
                    <h2 className="pb-2 mb-6 font-serif text-2xl border-b border-gray-200">Order Summary</h2>
                    <div className="p-8 bg-gray-50">
                        {orderDetails.items && orderDetails.items.length > 0 ? (
                            <div className="space-y-4">
                                {orderDetails.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center justify-between pb-4 border-b border-gray-200 last:border-0">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-white">
                                                <img 
                                                    src={item.imageUrl || item.image} 
                                                    alt={item.name} 
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>
                                            <div>
                                                <h4 className="font-serif">{item.name}</h4>
                                                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <div className="font-medium">
                                            LKR {(item.price * item.quantity).toLocaleString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="italic text-center text-gray-500">Order items details not available for this view.</p>
                        )}

                        <div className="pt-4 mt-4 space-y-2 border-t border-gray-200">
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>LKR {orderDetails.total?.toLocaleString() || '0'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <button 
                        onClick={() => navigate('/')}
                        className="px-12 py-4 text-sm font-bold tracking-widest text-white uppercase transition-colors bg-black hover:bg-gray-800"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
}
