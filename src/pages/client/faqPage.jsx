import { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

export default function FAQPage() {
    const [expandedItems, setExpandedItems] = useState({});

    const toggleItem = (categoryIndex, questionIndex) => {
        const key = `${categoryIndex}-${questionIndex}`;
        setExpandedItems(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const faqCategories = [
        {
            category: "Orders & Shipping",
            questions: [
                {
                    question: "How long does shipping take?",
                    answer: "We offer different shipping options: Express delivery within Colombo takes 1-2 business days, while standard island-wide shipping takes 3-5 business days. We also offer same-day delivery for orders placed before 2 PM within Colombo city limits."
                },
                {
                    question: "Do you offer free shipping?",
                    answer: "Yes! We provide free shipping on orders over LKR 5,000 within the Colombo district. For orders below this amount, a standard shipping fee of LKR 350 applies within Colombo and LKR 500 for other areas."
                },
                {
                    question: "Can I track my order?",
                    answer: "Absolutely! Once your order is dispatched, you'll receive a tracking number via SMS and email. You can track your package in real-time through our website or the courier partner's tracking system."
                }
            ]
        },
        {
            category: "Products & Quality",
            questions: [
                {
                    question: "Are your products authentic?",
                    answer: "Yes, we guarantee 100% authentic products. We source directly from authorized distributors and brand representatives. Each product comes with authenticity verification and we provide certificates when requested."
                },
                {
                    question: "Do you test products on animals?",
                    answer: "We are committed to cruelty-free beauty. None of our house brand products are tested on animals, and we prioritize working with suppliers who share our cruelty-free values."
                },
                {
                    question: "How do I know which products suit my skin type?",
                    answer: "We offer a free online skin consultation service. You can also contact our beauty experts via chat or phone for personalized product recommendations based on your skin type, concerns, and preferences."
                }
            ]
        },
        {
            category: "Returns & Exchanges",
            questions: [
                {
                    question: "What is your return policy?",
                    answer: "We offer a 30-day return policy for unopened products in original packaging. For opened products, returns are accepted within 7 days if you experience allergic reactions or product defects, with a valid reason and photos."
                },
                {
                    question: "How do I return a product?",
                    answer: "Contact our customer service team to initiate a return. We'll provide you with a return authorization number and prepaid shipping label. Pack the item securely in its original packaging and ship it back to us."
                }
            ]
        }
    ];

    return (
        <div className="w-full bg-white pt-24 pb-24">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6">Frequently Asked Questions</h1>
                    <p className="text-gray-500">Find answers to common questions about our products and services.</p>
                </div>

                <div className="space-y-16">
                    {faqCategories.map((category, catIdx) => (
                        <div key={catIdx}>
                            <h2 className="font-serif text-2xl mb-8 pb-2 border-b border-black">{category.category}</h2>
                            <div className="space-y-4">
                                {category.questions.map((item, qIdx) => {
                                    const isOpen = expandedItems[`${catIdx}-${qIdx}`];
                                    return (
                                        <div key={qIdx} className="border-b border-gray-100 last:border-0">
                                            <button 
                                                onClick={() => toggleItem(catIdx, qIdx)}
                                                className="w-full flex items-center justify-between py-6 text-left hover:text-gray-600 transition-colors"
                                            >
                                                <span className="font-medium text-lg pr-8">{item.question}</span>
                                                <span className="text-xs">
                                                    {isOpen ? <FaMinus /> : <FaPlus />}
                                                </span>
                                            </button>
                                            <div 
                                                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                                    isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'
                                                }`}
                                            >
                                                <p className="text-gray-500 leading-relaxed">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
