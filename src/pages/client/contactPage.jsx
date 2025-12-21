import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const contactInfo = [
        {
            icon: <FaPhone className="text-xl" />,
            title: "Phone",
            details: ["+94 11 234 5678", "+94 77 123 4567"],
            description: "Mon-Fri from 9am to 6pm"
        },
        {
            icon: <FaEnvelope className="text-xl" />,
            title: "Email",
            details: ["hello@eliore.lk", "support@eliore.lk"],
            description: "Online support 24/7"
        },
        {
            icon: <FaMapMarkerAlt className="text-xl" />,
            title: "Visit Us",
            details: ["123 Beauty Street", "Colombo 03, Sri Lanka"],
            description: "Come say hello at our office"
        }
    ];

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            console.log('Form submitted:', formData);
            toast.success('Message sent successfully!');
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
        } catch {
            toast.error('Failed to send message.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full bg-white pt-24 pb-24">
            {/* Hero Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="font-serif text-4xl md:text-6xl mb-6">Contact Us</h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed font-light">
                        Have a question or feedback? We'd love to hear from you.
                    </p>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
                        {/* Contact Info */}
                        <div className="lg:col-span-1 space-y-12">
                            <div>
                                <h2 className="font-serif text-2xl mb-8">Get in Touch</h2>
                                <p className="text-gray-600 mb-8 leading-relaxed">
                                    Whether you have a question about products, orders, or just want to say hello, our team is ready to answer all your questions.
                                </p>
                            </div>

                            <div className="space-y-8">
                                {contactInfo.map((info, idx) => (
                                    <div key={idx} className="flex gap-6">
                                        <div className="w-12 h-12 border border-gray-200 flex items-center justify-center flex-shrink-0">
                                            {info.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-serif text-lg mb-2">{info.title}</h3>
                                            {info.details.map((detail, i) => (
                                                <p key={i} className="text-gray-900 font-medium">{detail}</p>
                                            ))}
                                            <p className="text-sm text-gray-500 mt-1">{info.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div>
                                <h3 className="font-serif text-lg mb-4">Follow Us</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors"><FaFacebookF /></a>
                                    <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors"><FaInstagram /></a>
                                    <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors"><FaTwitter /></a>
                                    <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors"><FaWhatsapp /></a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            required
                                            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Message</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows="6"
                                        className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors resize-none"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                    ></textarea>
                                </div>

                                <div className="pt-6">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="bg-black text-white px-12 py-4 uppercase text-sm font-bold tracking-widest hover:bg-gray-800 transition-colors disabled:bg-gray-400"
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
