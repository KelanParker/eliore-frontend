import { FaHeart, FaLeaf, FaShieldAlt, FaUsers } from 'react-icons/fa';
import { CRYSTAL_BEAUTY_IMAGES } from '../../../utils/supabaseStorage';

export default function AboutPage() {
    const values = [
        {
            icon: <FaHeart className="text-2xl" />,
            title: "Passion for Beauty",
            description: "We believe beauty comes from within and our products help enhance your natural radiance.",
            image: CRYSTAL_BEAUTY_IMAGES.values.customer
        },
        {
            icon: <FaLeaf className="text-2xl" />,
            title: "Natural Ingredients",
            description: "Our formulations use carefully selected natural ingredients that are gentle on your skin.",
            image: CRYSTAL_BEAUTY_IMAGES.values.sustainability
        },
        {
            icon: <FaShieldAlt className="text-2xl" />,
            title: "Quality Assurance",
            description: "Every product undergoes rigorous testing to ensure the highest quality and safety standards.",
            image: CRYSTAL_BEAUTY_IMAGES.values.quality
        },
        {
            icon: <FaUsers className="text-2xl" />,
            title: "Innovation First",
            description: "We continuously research and develop new formulations to bring you the latest in beauty technology.",
            image: CRYSTAL_BEAUTY_IMAGES.values.innovation
        }
    ];

    const team = [
        {
            name: "Sarah Johnson",
            role: "Founder & CEO",
            image: CRYSTAL_BEAUTY_IMAGES.team.ceo,
            description: "Beauty industry veteran with 15+ years of experience in cosmetics and skincare."
        },
        {
            name: "Dr. Maya Patel",
            role: "Head of Research & Development",
            image: CRYSTAL_BEAUTY_IMAGES.team.research,
            description: "Dermatologist and cosmetic scientist specializing in skin-friendly formulations."
        },
        {
            name: "Emily Chen",
            role: "Marketing Director",
            image: CRYSTAL_BEAUTY_IMAGES.team.marketing,
            description: "Digital marketing expert passionate about connecting beauty with technology."
        },
        {
            name: "Lisa Wong",
            role: "Sales Manager",
            image: CRYSTAL_BEAUTY_IMAGES.team.sales,
            description: "Customer relationship specialist with expertise in beauty retail and consultations."
        }
    ];

    return (
        <div className="w-full bg-white pt-24">
            {/* Hero Section */}
            <section className="relative py-24 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="font-serif text-4xl md:text-6xl mb-6">About ELIORE</h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed font-light">
                        We're passionate about helping you discover your unique beauty through high-quality, 
                        ethically sourced, and scientifically proven cosmetic products.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="w-full md:w-1/2">
                            <div className="aspect-[4/5] bg-gray-100 relative overflow-hidden">
                                <img 
                                    src="https://images.unsplash.com/photo-1556228552-523de507863d?q=80&w=1974&auto=format&fit=crop" 
                                    alt="Our Story" 
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <h2 className="font-serif text-3xl md:text-4xl mb-6">Our Story</h2>
                            <div className="space-y-6 text-gray-600 leading-relaxed">
                                <p>
                                    Founded in 2020, ELIORE began with a simple yet powerful vision: to create a beauty brand that bridges the gap between luxury and accessibility. What started as a small collection of handcrafted skincare products has grown into a comprehensive beauty destination.
                                </p>
                                <p>
                                    Our journey has been driven by a commitment to quality and transparency. We believe that everyone deserves to know exactly what they're putting on their skin. That's why we've partnered with top dermatologists and chemists to develop formulations that are effective, safe, and sustainable.
                                </p>
                                <p>
                                    Today, ELIORE serves thousands of customers across Sri Lanka, but our core values remain unchanged. We are dedicated to empowering individuals to feel confident and beautiful in their own skin.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-black text-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl mb-4">Our Values</h2>
                        <p className="text-gray-400">The principles that guide everything we do</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {values.map((value, idx) => (
                            <div key={idx} className="text-center group">
                                <div className="w-16 h-16 mx-auto border border-white/20 rounded-full flex items-center justify-center mb-6 group-hover:border-white transition-colors">
                                    {value.icon}
                                </div>
                                <h3 className="font-serif text-xl mb-4">{value.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl mb-4">Meet The Team</h2>
                        <p className="text-gray-500">The experts behind your favorite products</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, idx) => (
                            <div key={idx} className="group">
                                <div className="aspect-[3/4] bg-gray-100 mb-6 overflow-hidden relative">
                                    <img 
                                        src={member.image} 
                                        alt={member.name} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="font-serif text-xl mb-1">{member.name}</h3>
                                <p className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-3">{member.role}</p>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {member.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
